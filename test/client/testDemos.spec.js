import { mount} from 'vue-test-utils'
import testDemos from '../../src/components/testDemos.vue'
import axios from 'axios'
import Vue from 'vue'


Vue.prototype.$http = axios

let wrapper

beforeEach(() => {
  wrapper = mount(testDemos) // 每次测试前确保我们的测试实例都是是干净完整的。返回一个wrapper对象
})

test('Test op_query_anti_cheat_policy to be called with args', () => {
  const argKeys = ["clientId","operationType","appId"]
  const antiArg = wrapper.vm._data.antiArg
  const stub = jest.fn() // 伪造一个jest的mock funciton
  wrapper.setMethods({ callUrl : stub }) // setMethods将这个方法覆写

  wrapper.find('#anti').trigger('click') // 对button触发一个click事件
  expect(antiArg.url).toBe("mtp-web/h5/op_query_anti_cheat_policy.json")
  expect(Object.keys(antiArg.arg)).toEqual(argKeys)
  expect(stub).toBeCalledWith(antiArg)
})

test('Test get_sys_parameter to be called with args', () => {
  const argKeys = ["clientId","appId"]
  const sysArg = wrapper.vm._data.sysArg
  const stub = jest.fn() // 伪造一个jest的mock funciton
  wrapper.setMethods({ callUrl : stub }) // setMethods将这个方法覆写

  wrapper.find('#sys').trigger('click') // 对button触发一个click事件
  expect(sysArg.url).toBe("mtp-web/h5/get_sys_parameter.json")
  expect(Object.keys(sysArg.arg)).toEqual(argKeys)
  expect(stub).toBeCalledWith(sysArg)
})

test('Test issue_pa_gold_new to be called with args', () => {
  const argKeys = ["activityId" ,"clientId","operation","appId"]
  const goldArg = wrapper.vm._data.goldArg
  const stub = jest.fn() // 伪造一个jest的mock funciton
  wrapper.setMethods({ callUrl : stub }) // setMethods将这个方法覆写

  wrapper.find('#gold').trigger('click') // 对button触发一个click事件
  expect(goldArg.url).toBe("mtp-web/h5/issue_pa_gold_new.json")
  expect(Object.keys(goldArg.arg)).toEqual(argKeys)
  expect(stub).toBeCalledWith(goldArg)
})