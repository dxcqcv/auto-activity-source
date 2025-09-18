import Axios from 'axios'

let fileCacheObj = null;

class FileCache {
    constructor() {
        this.threshold = 1024 * 1024;
        this.fileObj = {};
        this.changedFileArr = []; //[{path: "", content: ""}]
    }
    clearCache() {
        this.fileObj = {}
    }
    readFile(req) {
        return new Promise((resolve, reject) => {
            let path = req.path;
            if(this.fileObj[path]) {
                resolve(this.fileObj[path]);
            } else {
                Axios.post('/auth/readFile', req).then((res) => {
                    switch(res.data.code) {
                        case 1000:
                            this.fileObj[path] = res.data.content;
                            resolve(res.data.content);
                            break;
                        case 1001: //未登录
                        case 1002: //参数错误
                            alert(res.data.msg)
                            reject()
                            break;
                    }
                }).catch((err) => {
                    alert("Server 500:读取文件失败！");
                    reject();
                });
            }
        });
    }
    saveFileContent(changedItem) {
        this.changedFileArr.push(changedItem);
    }
    postFileContent(trynum = 0) {
        return new Promise((resolve, reject) => {
            if(this.changedFileArr.length == 0) {
                resolve({
                    code: 1003,
                    msg: "无文件修改！"
                });
            } else {
                Axios.post('/auth/writeFile', {
                    token: sessionStorage.getItem('login-token'),
                    changedFileArr: this.changedFileArr
                }).then((res) => {
                    this.changedFileArr = [];
                    resolve(res.data);
                }).catch((res) => {
                    reject(res);
                    // if(trynum < 2) { //失败
                    //     this.postFileContent(++trynum);
                    // } else {
                    //     console.log("保存文件失败！");
                    //     reject();
                    // }
                });
            }
        });
    }
}

export default function getFileCacheObj() {
    if(!fileCacheObj) {
        fileCacheObj = new FileCache();
    }
    return fileCacheObj;
}