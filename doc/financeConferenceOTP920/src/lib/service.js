import Host from './host'

let _Single = null
let ajaxList = null
let host = Host()

let getUrlParam = function(name, url){
    if(!name){
        return '';
    }
    url = url || location.search;
    name = name.replace(/(?=[\\^$*+?.():|{}])/, '\\');
    var reg = new RegExp('(?:[?&]|^)' + name + '=([^?&#]*)', 'i');
    var match = url.match(reg);
    return !match ? '' : match[1];
};

export default function() {
  return class ServiceInstance {
    constructor() {
      if (!_Single) {
        _Single = this
      }
      return _Single
    }

    static single() {
      if (!_Single) _Single = new ServiceInstance()
      return _Single
    }

    getLocalData(url, param) {

      if(process.env.NODE_ENV == 'development') { // or else json files will be required in production
        return new Promise((resolve, reject) => {
          ajaxList = require('../json/' + url);
          resolve(ajaxList)
        })
      } else {
        return new Promise((resolve, reject) => {
          $.ajax({
            url: './static/json/' + url,
            type:'GET',
            data: param,
            dataType: 'json',
            contentType: "application/json;charset-UTF-8",
            xhrFields: {
                withCredentials: true//POST跨域后支持cookie操作
            },
            success: res => {
                resolve(res);
            },
            error: res => {
                reject(res);
            }
          })
        })
      }
    }

    getRemoteData(url, param, deviceInfo) {
      if(process.env.NODE_ENV == 'development' && getUrlParam('isdebug')) {
        let arr = url.split('/'),
            len = arr.length,
            file = arr[len - 1];
        return new Promise((resolve, reject) => {
          ajaxList = require('../../mock/' + file);
          resolve(ajaxList)
        })
      } else {
        return new Promise((resolve, reject) => {
          $.ajax({
            url: host.single().getMTPURL() + url,
            type:'POST',
            data: param,
            dataType: 'json',
            contentType: "application/json;charset-UTF-8",
            xhrFields: {
                withCredentials: true//POST跨域后支持cookie操作
            },
            beforeSend: function(xhr){
                xhr.setRequestHeader('devInfo', encodeURIComponent(deviceInfo));
            },
            success: res => {
                resolve(res);
            },
            error: res => {
                reject(res);
            }
          })
        })
      }
    }
  }
}
