import { mount} from 'vue-test-utils'
import Login from '../../src/components/Login.vue'
import Vue from 'vue'
import Vuetify from 'vuetify'
import axios from 'axios'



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

Vue.prototype.$http = axios

Vue.use(Vuetify)
let wrapper

const $router = { // 声明一个$router对象
  push: jest.fn()
}

beforeEach(() => {
  wrapper = mount(Login, {
    mocks: {
      $router // 在beforeEach钩子里挂载进mount的mocks里。
    }
  }) // 每次测试前确保我们的测试实例都是是干净完整的。返回一个wrapper对象
})

test('Should have two input & one button', () => {
  
  const inputs = wrapper.findAll('.input-group__input') // 通过findAll来查找dom或者vue实例
  const loginButton = wrapper.find('.btn__content') // 通过find查找元素
  expect(inputs.length).toBe(2) // 应该有两个输入框
  expect(loginButton).toBeTruthy() // 应该有一个登录按钮。 只要断言条件不为空或这false，toBeTruthy就能通过。
})

test('Should have the expected html structure', () => {
  expect(wrapper.element).toMatchSnapshot() // 调用toMatchSnapshot来比对快照
})

test('login should be called after clicking the button', () => {
  const stub = jest.fn() // 伪造一个jest的mock funciton
  wrapper.setMethods({ login: stub }) // setMethods将login这个方法覆写
  wrapper.find('.loginBtn').trigger('click') // 对button触发一个click事件
  expect(stub).toBeCalled() // 查看login是否被调用
})

test('Failed to login if not typing the correct password', async () => {
  wrapper.setData({
    account: 'long',
    password: '1234'
  }) // 模拟用户输入数据
  const result = await wrapper.vm.login() // 模拟异步请求的效果
  expect(result.data.success).toBe(false) // 期望返回的数据里success是false
  expect(result.data.info).toBe('用户不存在！')
})

test('Succeeded to login if typing the correct account & password', async () => {
  wrapper.setData({
    account: 'long',
    password: 'dx'
  })
  const result = await wrapper.vm.login()
  expect(result.data.success).toBe(true)
})