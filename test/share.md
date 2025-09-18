单元测试

前言
本次分享使用`乐高`系统为测试系统，主要测试前端vue部分，捎带涉及一些node.js测试

简介
本文只为了解到测试的意义，Jest测试框架的搭建，前后端测试的异同点，如何写测试用例，如何查看测试结果并提升我们的测试覆盖率，100%测试覆盖率是否是必须，以及在搭建测试环境、以及测试本身过程中遇到的各种疑难杂症。希望可以作为入门前端以及Node端测试的文章吧。

项目结构
有了`乐高`项目结构作为骨架，加入Jest测试框架就很简单了。

.
├── README.md
├── app.js  // Koa入口文件
├── build // vue-cli 生成，用于webpack监听、构建
│   ├── build.js
│   ├── check-versions.js
│   ├── dev-client.js
│   ├── dev-server.js
│   ├── utils.js
│   ├── webpack.base.conf.js
│   ├── webpack.dev.conf.js
│   └── webpack.prod.conf.js
├── config // vue-cli 生成&自己加的一些配置文件
│   ├── default.conf
│   ├── dev.env.js
│   ├── index.js
│   └── prod.env.js
├── dist // Vue build 后的文件夹
│   ├── index.html // 入口文件
│   └── static // 静态资源
├── index.html // vue-cli生成，用于容纳Vue组件的主html文件。单页应用就只有一个html
├── package.json // npm的依赖、项目信息文件、Jest的配置项 <-- 新
├── server // Koa后端，用于提供Api
│   ├── config // 配置文件夹
│   ├── controllers // controller-控制器
│   ├── models // model-模型
│   ├── routes // route-路由
├── src // vue-cli 生成&自己添加的utils工具类
│   ├── App.vue // 主文件
│   ├── assets // 相关静态资源存放
│   ├── components // 单文件组件
│   ├── main.js // 引入Vue等资源、挂载Vue的入口js
│   └── utils // 工具文件夹-封装的可复用的方法、功能
├── templates // 母板
├── static // 公共访问静态文件
├── uploads // 上传图片目录
├── test
│   ├── sever // 服务端测试 <-- 新
│   └── client // 客户端（前端）测试 <-- 新
└── yarn.lock // 用yarn自动生成的lock文件
可以看到新增的或者说更新的东西只有几个：

最主要的test文件夹，包含了客户端（前端）和服务端的测试文件
package.json，更新了一些依赖以及Jest的配置项
主要环境：Vue2，Koa2，Nodejs v8.5.0及以上

测试用到的一些关键依赖

jest: ^21.2.1
babel-jest: ^21.2.0
supertest: ^3.0.0
剩下依赖可以项目demo仓库。

搭建Jest测试环境
对于测试来说，我也是个新手。至于为什么选择了Jest，而不是其他框架（例如mocha+chai、jasmine等），我觉得有如下我自己的观点（当然你也可以不采用它）：

1. 由Facebook开发，保证了更新速度以及框架质量
2. 它有很多集成的功能（比如断言库、比如测试覆盖率）
3. 文档完善，配置简单
4. 支持typescript，我在学习typescript的时候也用了Jest来写测试
5. Vue官方的单元测试框架vue-test-utils专门有配合Jest的测试说明
6. 支持快照功能，对前端单元测试是一大利好
7. 如果你是React技术栈，Jest天生就适配React

安装

npm install jest babel-jest  --save-dev

为了使用babel-jest需要修改项目目录下的.babelrc配置文件，增加env属性，配置test环境如下：

1. 增加presets

"env": {
  "test": {
    "presets": ["env", "stage-2"] // 采用babel-presents-env来转译
  }
}


通常我们将测试文件（*.test.js或*.spec.js）放置在项目的test目录下。Jest将会自动运行这些测试用例。值得一提的是，通常我们将基于TDD的测试文件命名为*.test.js，把基于BDD的测试文件命名为*.spec.js。

我们可以在package.json的scripts字段里加入test的命令（如果原本存在则换一个名字，不要冲突）

"scripts": {
  // ...其他命令
  "test": "jest"
  // ...其他命令
},
这样我们就可以在终端直接运行npm test来执行测试了。下面我们先来从后端的Api测试开始写起。

Koa后端Api测试
重现一下之前的应用的操作流程，可以发现应用分为登录前和登录后两种状态。



可以根据操作流程或者后端api的结构来写测试。如果根据操作流程来写测试就可以分为登录前和登录后。如果根据后端api的结构的话，就可以根据routes或者controllers的结构、功能来写测试。

由于本例登录前和登录后的api基本上是分开的，所以我主要根据上述后者（routes或controllers）来写测试。

到此需要解释一下一般来说（写）测试的步骤：

写测试说明，针对你的每条测试说明测试了什么功能，预期结果是什么。
写测试主体，通常是 输入 -> 输出。
判断测试结果，拿输出和预期做对比。如果输出和预期相符，则测试通过。反之，不通过。
在test文件夹下新建一个server文件夹。然后创建一个user.spec.js文件。

我们可以通过

import server from '../../app.js'
的方式将我们的Koa应用的主入口文件引入。但是此时遇到了一个问题。我们如何对这个server发起http请求，并对其的返回结果做出判断呢？

使用supertest这个工具。它是专门用来测试nodejs端HTTP server的测试工具。它内封了superagent这个著名的Ajax请求库。并且支持Promise，意味着我们对于异步请求的结果也能通过async await的方式很好的控制了。

安装：

npm install supertest --save-dev
现在开始着手写我们第一个测试用例。先写一个针对登录功能的吧。当我们输入了错误的用户名或者密码的时候将无法登录，后端返回的参数里，success会是false。

// test/server/user.spec.js

import server from '../../app.js'
import request from 'supertest'

afterEach(() => {
  server.close() // 当所有测试都跑完了之后，关闭server
})

// 如果输入用户名为Long，密码为1234则无法登录。正确应为long和dx。
test('Failed to login if typing Long & 1234', async () => { // 注意用了async
  const response = await request(server) // 注意这里用了await
                    .post('/auth/user') // post方法向'/auth/user'发送下面的数据
                    .send({
                      name: 'Long',
                      password: '1234'
                    })
  expect(response.body.success).toBe(false) // 期望回传的body的success值是false（代表登录失败）
})
上述例子中，test()方法能接受3个参数，第一个是对测试的描述(string)，第二个是回调函数(fn)，第三个是延时参数(number)。本例不需要延时。然后expect()函数里放输出，再用各种match方法来将预期和输出做对比。

在终端执行npm test，得到如下关键的报错信息：

● Post todolist failed if not give the params

   TypeError: app.address is not a function
...

● Post todolist failed if not give the params

   TypeError: _app2.default.close is not a function
这是怎么回事？说明我们import进来的server看来并没有close、address等方法。原因在于我们在app.js里最后一句：

export default app
此处export出来的是一个对象。但我们实际上需要一个function。

在谷歌的过程中，找到两种解决办法：

参考解决办法1和解决办法2

1. 修改app.js

将

app.listen(8889, () => {
  console.log(`Koa is listening in 8889`)
})

export default app
改为

export default app.listen(8889, () => {
  console.log(`Koa is listening in 8889`)
})
即可。

2. 修改你的test文件：

在里要用到server的地方都改为server.callback()：

const response = await request(server.callback())
                    .post('/auth/user')
                    .send({
                      name: 'long',
                      password: '1234'
                    })
我采用的是第一种做法。

改完之后，顺利通过：

PASS  test/sever/user.test.js
 ✓ Failed to login if typing long & 1234 (248ms)
然而此时发现一个问题，为何测试结束了，jest还占用着终端进程呢？我想要的是测试完jest就自动退出了。查了一下文档，发现它的cli有个参数--forceExit能解决这个问题，于是就把package.json里的test命令修改一下（后续我们还将修改几次）加上这个参数：

"scripts": {
  // ...其他命令
  "test": "jest --forceExit"
  // ...其他命令
},
再测试一遍，发现没问题。这样一来我们就可以继续依葫芦画瓢，把auth/*这个路由的功能都测试一遍：

测试用例如下：

import server from '../../app.js'
import request from 'supertest'

afterEach(() => {
  server.close()
})

test('Failed to login if typing Long & 1234', async () => {
  const response = await request(server)
                    .post('/auth/user')
                    .send({
                      name: 'Long',
                      password: '1234'
                    })
  expect(response.body.success).toBe(false)
})

test('Successed to login if typing long & dx', async () => {
  const response = await request(server)
                    .post('/auth/user')
                    .send({
                      name: 'long',
                      password: 'dx'
                    })
  expect(response.body.success).toBe(true)
})

test('Failed to login if typing Robin & 123', async () => {
  const response = await request(server)
                    .post('/auth/user')
                    .send({
                      name: 'Robin',
                      password: '123'
                    })
  expect(response.body.info).toBe('用户不存在！')
})

都很简洁易懂，看描述+预期你就能知道在测试什么了。不过需要注意一点的是，我们用到了toBe()和toEqual()两个方法。乍一看好像没有区别。实际上有大区别。

简单来说，toBe()适合===这个判断条件。比如1 === 1，'hello' === 'hello'。但要判断比如数组或者对象相等的话需要用toEqual()这个方法。


对照着api的接口，我们已经将它们都测试了一遍。那是不是我们对于服务端的测试已经结束了呢？其实不是的。要想保证后端api的健壮性，我们得将很多情况都考虑到。但是人为的去排查每个条件、语句什么的必然过于繁琐和机械。于是我们需要一个指标来帮我们确保测试的全面性。这就是测试覆盖率了。

后端api测试覆盖率
上面说过，Jest是自带了测试覆盖率功能的（其实就是基于istanbul这个工具来生成测试覆盖率的）。要如何开启呢？这里我还走了不少坑。

通过阅读官方的配置文档，我确定了几个需要开启的参数：

coverageDirectory，指定输出测试覆盖率报告的目录
coverageReporters，指定输出的测试覆盖率报告的形式，具体可以参考istanbul的说明
collectCoverage，是否要收集覆盖率信息，当然是。
verbose，用于显示每个测试用例的通过与否。
于是我们需要在package.json里配置一个Jest字段（不是在scripts字段里配置，而是和scripts在同一级的字段），来配置Jest。

配置如下：

"jest": {
  "verbose": true,
  "coverageDirectory": "coverage",
  "collectCoverage": true,
  "coverageReporters": [
    "lcov", // 会生成lcov测试结果以及HTML格式的漂亮的测试覆盖率报告
    "text" // 会在命令行界面输出简单的测试报告
  ]
}
然后我们再进行一遍测试，可以看到在终端里已经输出了简易的测试报告总结：



从中我们能看到一些字段是100%，而一些不是100%。最后一列Uncovered Lines就是告诉我们，测试里没有覆盖到的代码行。为了更直观地看到测试的结果报告，可以到项目的根目录下找到一个coverage的目录，在lcov-report目录里有个index.html就是输出的html报告。打开来看看：



Vue前端测试
Vue的前端测试我就要推荐来自官方的vue-test-utils了。当然前端测试大致分成了单元测试（Unit test)和端对端测试(e2e test)，由于端对端的测试对于测试环境的要求比较严苛，而且测试起来比较繁琐，而且官方给出的测试框架是单元测试框架，因此本文对于Vue的前端测试也仅介绍配合官方工具的单元测试。

在Vue的前端测试中我们能够了解到jest的mock、snapshot等特性和用法和vue-test-utils提供的mount、shallow、setData等一系列操作。

安装vue-test-utils
根据官网(https://vue-test-utils.vuejs.org/)的介绍我们需要安装如下：

`npm install vue-test-utils vue-jest jest-serializer-vue --save-dev`

其中，vue-test-utils是最关键的测试框架。提供了一系列对于Vue组件的测试操作。（下面会提到）。vue-jest用于处理*.vue的文件，jest-serializer-vue用于快照测试提供快照序列化。

配置vue-test-utils以及jest
1. 修改.babelrc

在test的env里增加或修改presets：

{
  "presets": [
    ["env", { "modules": false }],
    "stage-2"
  ],
  "plugins": [
    "transform-runtime"
  ],
  "comments": false,
  "env": {
    "test": {
      "presets": [
        ["env", { "targets": { "node": "current" }}] // 增加或修改
      ]
    }
  }
}
2. 修改package.json里的jest配置：

"jest": {
  "verbose": true,
  "moduleFileExtensions": [
    "js"
  ],
  "transform": { // 增加transform转换
    ".*\\.(vue)$": "<rootDir>/node_modules/vue-jest",
    "^.+\\.js$": "<rootDir>/node_modules/babel-jest"
  },
  "coverageDirectory": "coverage",
  "collectCoverage": true,
  "coverageReporters": [
    "lcov",
    "text"
  ],
  "moduleNameMapper": { // 处理webpack alias
    "@/(.*)$": "<rootDir>/src/$1"
  },
  "snapshotSerializers": [ // 配置快照测试
    "<rootDir>/node_modules/jest-serializer-vue"
  ]
}
前端单元测试的一些说明
关于vue-test-utils和Jest的配合测试，可以查看这个系列的文章(https://alexjoverm.github.io/2017/08/21/Write-the-first-Vue-js-Component-Unit-Test-in-Jest/)。

接着，明确一下前端单元测试都需要测试些什么东西。引用vue-test-utils的说法：

对于 UI 组件来说，我们不推荐一味追求行级覆盖率，因为它会导致我们过分关注组件的内部实现细节，从而导致琐碎的测试。

取而代之的是，我们推荐把测试撰写为断言你的组件的公共接口，并在一个黑盒内部处理它。一个简单的测试用例将会断言一些输入 (用户的交互或 prop 的改变) 提供给某组件之后是否导致预期结果 (渲染结果或触发自定义事件)。

比如，对于每次点击按钮都会将计数加一的 Counter 组件来说，其测试用例将会模拟点击并断言渲染结果会加 1。该测试并没有关注 Counter 如何递增数值，而只关注其输入和输出。

该提议的好处在于，即便该组件的内部实现已经随时间发生了改变，只要你的组件的公共接口始终保持一致，测试就可以通过。

所以，相对于后端api测试看重测试覆盖率而言，前端的单元测试是不必一味追求测试覆盖率的。（当然你要想达到100%测试覆盖率也是没问题的，只不过如果要达到这样的效果你需要撰写非常多繁琐的测试用例，占用太多时间，得不偿失。）替代地，我们只需要回归测试的本源：给定输入，我只关心输出，不考虑内部如何实现。只要能覆盖到和用户相关的操作，能测试到页面的功能即可。

和之前类似，我们在test/client目录下书写我们的测试用例。对于Vue的单元测试来说，我们就是针对*.vue文件进行测试了。由于本例里的app.vue无实际意义，所以就测试Login.vue等。

运用vue-test-utils如何来进行测试呢？简单来说，我们需要的做的就是用vue-test-utils提供的mount或者shallow方法将组件在后端渲染出来，然后通过一些诸如setData，propsData、setMethods等方法模拟用户的操作或者模拟我们的测试条件，最后再用jest提供的expect断言来对预期的结果进行判断。这里的预期就很丰富了。我们可以通过判断事件是否触发、元素是否存在、数据是否正确、方法是否被调用等等来对我们的组件进行比较全面的测试。下面的例子里也会比较完整地介绍它们。

Login.vue的测试
创建一个login.spec.js文件。

首先我们来测试页面里是否有两个输入框和一个登录按钮。根据官方文档，我首先注意到了shallow rendering，它的说明是，对于某个组件而言，只渲染这个组件本身，而不渲染它的子组件，让测试速度提高，也符合单元测试的理念。看着好像很不错的样子，拿过来用。

查找元素测试
import { shallow } from 'vue-test-utils'
import Login from '../../src/components/Login.vue'

let wrapper

beforeEach(() => {
  wrapper = shallow(Login) // 每次测试前确保我们的测试实例都是是干净完整的。返回一个wrapper对象
})

test('Should have two input & one button', () => {
  const inputs = wrapper.findAll('.input-group__input') // 通过findAll来查找dom或者vue实例
  const loginButton = wrapper.find('.loginBtn') // 通过find查找元素
  expect(inputs.length).toBe(2) // 应该有两个输入框
  expect(loginButton).toBeTruthy() // 应该有一个登录按钮。 只要断言条件不为空或这false，toBeTruthy就能通过。
})
一切看起来很正常。运行测试。结果报错了。报错是input.length并不等于2。通过debug断点查看，确实并没有找到元素。

这是怎么回事？因为，形如el-input、el-button其实也相当于是子组件啊，所以shallow并不能将它们渲染出来。在这种情况下，用shallow来渲染就不合适了。所以还是需要用mount来渲染，它会将页面渲染成它应该有的样子。

import { mount } from 'vue-test-utils'
import Login from '../../src/components/Login.vue'

let wrapper

beforeEach(() => {
  wrapper = mount(Login) // 每次测试前确保我们的测试实例都是是干净完整的。返回一个wrapper对象
})

测试，还是报错！还是没有找到它们。为什么呢？再想想。应该是我们并没有将Vuetify引入我们的测试里。因为.input-group__input实际上是Vuetify的一个组件，如果没有引入它，vue自然无法将一个input-group__input渲染成<div class="input-group__input "><input></div>这样的形式。想通了就好说了，把它引进来。因为我们的项目里在webpack环境下是有一个main.js作为入口文件的，在测试里可没有这个东西。所以Vue自然也不知道你测试里用到了什么依赖，需要我们单独引入：

import { mount } from 'vue-test-utils'
import Login from '../../src/components/Login.vue'

import Vue from 'vue'
import Vuetify from 'vuetify'
Vue.use(Vuetify)

// ...
再次运行测试，通过！

快照测试
接下来，使用Jest内置的一个特别棒的特性：快照（snapshot）。它能够将某个状态下的html结构以一个快照文件的形式存储下来，以后每次运行快照测试的时候如果发现跟之前的快照测试的结果不一致，测试就无法通过。

当然如果是以后页面确实需要发生改变，快照需要更新，那么只需要在执行jest的时候增加一个-u的参数，就能实现快照的更新。

说完了原理来实践一下。对于登录页，实际上我们只需要确保html结构没问题那么所有必要的元素自然就存在。因此快照测试写起来特别方便：

test('Should have the expected html structure', () => {
  expect(wrapper.element).toMatchSnapshot() // 调用toMatchSnapshot来比对快照
})
如果是第一次进行快照测试，那么它会在你的测试文件所在目录下新建一个__snapshots__的目录存放快照文件。
可以看到它将整个html结构以快照的形式保存下来了。快照测试能确保我们的前端页面结构的完整性和稳定性。

methods测试
很多时候我们需要测试在某些情况下，Vue中的一些methods能否被触发。比如本例里的，我们点击登录按钮应对要触发login这个方法。于是就涉及到了methods的测试，这个时候vue-test-utils提供的setMethods这个方法就很有用了。我们可以通过设置（覆盖）login这个方法，来查看它是否被触发了。

注意，一旦setMethods了某个方法，那么在某个test()内部，这个方法原本的作用将完全被你的新function覆盖。包括这个Vue实例里其他methods通过this.xxx()方式调用也一样。

test('login should be called after clicking the button', () => {
  const stub = jest.fn() // 伪造一个jest的mock funciton
  wrapper.setMethods({ login: stub }) // setMethods将login这个方法覆写
  wrapper.find('.loginBtn').trigger('click') // 对button触发一个click事件
  expect(stub).toBeCalled() // 查看login是否被调用
})
注意到这里我们用到了jest.fn这个方法。此处你只需要明白这个是jest提供的，可以用来检测是否被调用的方法。

mock方法测试
接下去就是对登录这个功能的测试了。由于我们之前把Koa的后端api进行了测试，所以我们在前端测试中，可以默认后端的api接口都是返回正确的结果的。（这也是我们先进行了Koa端测试的原因，保证了后端api的健壮性回到前端测试的时候就能很轻松）

虽然道理是说得通的，但是我们如何来默认、或者说“伪造”我们的api请求，以及返回的数据呢？这个时候就需要用上Jest一个非常有用的功能mock了。可以说mock这个词对很多做前端的朋友来说，不是很陌生。在没有后端，或者后端功能还未完成的时候，我们可以通过api的mock来实现伪造请求和数据。

Jest的mock也是同理，不过它更厉害的一点是，它能伪造库。比如我们接下去要用的HTTP请求库axios。对于我们的页面来说，登录只需要发送post请求，判断返回的success是否是true即可。我们先来mock一下axios以及它的post请求。

jest.mock('axios', () => ({
  post: jest.fn(() => Promise.resolve({
    data: {
      success: false,
      info: '用户不存在！'
    }
  }))
}))
然后我们可以把axios引入我们的项目了：


import axios from 'axios'

Vue.prototype.$http = axios

jest.mock(....)

然后你还会注意到我们用到了jest.fn()的方法，它是jest的mock方法里很重要的一部分。它本身是一个mock function。通过它能够实现方法调用的追踪以及后面会说到的能够实现创建复杂行为的模拟功能。

继续我们没写完的测试：

test('Failed to login if not typing the correct password', async () => {
  wrapper.setData({
    account: 'dodo',
    password: '1234'
  }) // 模拟用户输入数据
  const result = await wrapper.vm.login() // 模拟异步请求的效果
  expect(result.data.success).toBe(false) // 期望返回的数据里success是false
  expect(result.data.info).toBe('用户不存在！')
})
我们通过setData来模拟用户在两个input框内输入了数据。然后通过wrapper.vm.login()来显式调用login的方法。由于我们返回的是一个Promise对象，所以可以用async await将resolve里的数据拿出来。然后测试是否和预期相符。我们这次是测试了输入错误的情况，测试通过，没有问题。那如果我接下去要再测试用户密码都通过的测试怎么办？我们mock的axios的post方法只有一个，难不成还能一个方法输出多种结果？

创建复杂行为测试
回顾一下我们的mock写法：

jest.mock('axios', () => ({
  post: jest.fn(() => Promise.resolve({
    data: {
      success: false,
      info: '用户不存在！'
    }
  }))
}))
可以看到，采用这种写法的话，post请求始终只能返回一种结果。如何做到既能mock这个post方法又能实现多种结果测试？接下去就要用到Jest另一个杀手锏的方法：mockImplementationOnce。官方的示例如下：

const myMockFn = jest.fn(() => 'default')
  .mockImplementationOnce(() => 'first call')
  .mockImplementationOnce(() => 'second call');

console.log(myMockFn(), myMockFn(), myMockFn(), myMockFn());
// > 'first call', 'second call', 'default', 'default'
4次调用同一个方法却能给出不同的运行结果。这正是我们想要的。

于是在我们测试登录成功这个方法的时候我们需要改写一下我们对axios的mock方法：

jest.mock('axios', () => ({
  post: jest.fn()
        .mockImplementationOnce(() => Promise.resolve({
          data: {
            success: false,
            info: '用户不存在！'
          }
        }))
        .mockImplementationOnce(() => Promise.resolve({
          data: {
            success: true,
            token: 'xxx' // 随意返回一个token
          }
        }))
}))
然后开始写我们的测试：

test('Succeeded to login if typing the correct account & password', async () => {
  wrapper.setData({
    account: 'long',
    password: '123'
  })
  const result = await wrapper.vm.login()
  expect(result.data.success).toBe(true)
})
就在我认为跟之前的测试没有什么两样的时候，报错传来了。先来看看当success为true的时候，login在做什么：

if (res.data.success) { // 如果成功
  sessionStorage.setItem('demo-token', res.data.token) // 用sessionStorage把token存下来
}
很快我就看到了错误所在：我们的测试环境里并没有sessionStorage这个原本应该在浏览器端的东西。很容易找到问题的解决办法。

首先安装一下mock-local-storage这个库（也包括了sessionStorage）


npm install mock-local-storage --save-dev

然后配置一下package.json里的jest参数：

"jest": {
  // ...
  "setupTestFrameworkScriptFile": "mock-local-storage"
}
如果在测试中需要用到其他方法比如vue-router，阅读过官方的建议，我们不应该引入vue-router，这样会破坏我们的单元测试。相应的，我们可以mock它。不过这次是用vue-test-utils自带的mocks特性了：

const $router = { // 声明一个$router对象
  push: jest.fn()
}

beforeEach(() => {
  wrapper = mount(Login, {
    mocks: {
      $router // 在beforeEach钩子里挂载进mount的mocks里。
    }
  })
})
通过这个方式，会把$router这个对象挂载到实例的prototype上，就能实现在组件内部通过this.$router.push()的方式来调用了。

上述两个问题解决之后，我们的测试也顺利通过了：

总结
本文用了很大的篇幅描述了如何搭建一个Jest测试环境，并在测试过程中不断完善我们的测试环境。讲述了Koa后端测试的方法和测试覆盖率的提高，讲述了Vue前端单元测试环境的搭建以及许多相应的测试实例，以及在测试过程中不停地遇到问题并解决问题。
