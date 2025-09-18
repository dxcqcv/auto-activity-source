
/**
 * 水印地址
 */
const selloutImgUrl = require('../../img/sellout.png')
const canNotPurchaseImgUrl = require('../../img/sellpause.png')

/**
 * 角标。
 * 格式如 xxxx|xxxx|xxxx，老角标也可能有数组
 * @param {string | array} - superscript 角标
 */
const getSuperscript = (superscript) => {
  let ret;
  if (superscript && typeof superscript === 'string') {
    ret = superscript.split('|');
  } else {
    ret = superscript;
  }
  return ret;
}
/**
 * 展示水印，售罄或者暂停申购
 * 如果售罄则优先展示售罄，之后再判断暂停申购
 * @param {*} - purch   false为暂停申购
 *            - productStatus 产品状态,不传则表示没有售罄的概念。
 * @return showImgUrl 水银地址 可为空
 */
const waterMarkDefaults = {productStatus: ''};
const getWaterMark = (purch,{productStatus = waterMarkDefaults.productStatus},
)=> {
  let showImgUrl = '';
  const canPurch = productStatus !== '05' && productStatus !== '02';
  // 在售卖阶段额外判断是否可以购买标识,如果为false则显示暂停申购水印
  if (productStatus && !canPurch) {
    showImgUrl = selloutImgUrl;
  } else if (!purch) {
    showImgUrl = canNotPurchaseImgUrl;
  }
  return showImgUrl;
};

/**
 * 是否展示闹钟。
 * app内有闹钟，app外没有, 默认五分钟内不展示.
 * 只要有起始日期，且大于五分钟就显示闹钟。过了起止日期的话，interTimes就是负数了。
 * @param - currentTime 统当前时间，格式为yyyyMMdd HHmmss
 *        - raisingPeriodStart 募集起始时间，格式为：yyyyMMdd HHmmss
 *        - interTime 多少分钟内不展示，单位为秒
 */
const getAlarmValueDefaults = {
  interTime: 300,
};
const getShowAlarmValue = (
  currentTime,
  raisingPeriodStart,
  {
    interTime = getAlarmValueDefaults.interTime,
  }= getAlarmValueDefaults
)=> {
  // 展示闹钟
  let showAlarm = false;
  const time =
    currentTime && raisingPeriodStart && intervalTimes(raisingPeriodStart, currentTime) / 1000; // 秒
  showAlarm = time > interTime
  //&& getYQBNativeVersion();
  return showAlarm;
};
/**
 * 转换为UTC时间
 * 将日期
 * @param {Date} date 日期
 * @returns {Date} UTC时间
 */
function treatAsUTC(date) {
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date;
}

/**
 * 日期差
 * dt:yyyyMMddHHmmss
 * @param dt1
 * @param dt2
 * @returns {*}
 */
function intervalTimes(dt1, dt2){
  dt1 = dt1.replace(/\s/g, '');
  dt2 = dt2.replace(/\s/g, '');
  const time1 = new Date(
      Number(dt1.substr(0, 4)),
      Number(Number(dt1.substr(4, 2)) - 1),
      Number(dt1.substr(6, 2)),
      Number(dt1.substr(8, 2)),
      Number(dt1.substr(10, 2)),
      Number(dt1.substr(12, 2)),
    ),
    time2 = new Date(
      Number(dt2.substr(0, 4)),
      Number(Number(dt2.substr(4, 2)) - 1),
      Number(dt2.substr(6, 2)),
      Number(dt2.substr(8, 2)),
      Number(dt2.substr(10, 2)),
      Number(dt2.substr(12, 2)),
    ),
    t1 = treatAsUTC(time1),
    t2 = treatAsUTC(time2),
    ms = t1 - t2;
  return ms;
}
/**
 * 收益率
 * 如果是七日年化0或净值9，收益率保留四位有效数字；
 * @param {*} - yieldRate {number} 收益率
 *            - netValue  {number} 最新净值，只有当需要展示净值时才传。
 *            - rateType  {string} 收益率类型，不传默认为‘’，即有效数字为2位
 * @returns {string} 收益率
 */
const getYieldRateDefaults = {netValue: 0, rateType: ''};
const getYieldRate = (
  yieldRate,
  {
    netValue = getYieldRateDefaults.netValue,
    rateType = getYieldRateDefaults.rateType,
  }
) => {
  const precisionArray = ['0', '9'];
  const precision = precisionArray.indexOf(rateType) > -1 ? 4 : 2;
  // yieldRate和netValue单位都是百万分之一，但显示yieldRate有单位%，所以少除以100
  const rateValue = rateType === '9' ? netValue / 100 : yieldRate;
  const rate = numToFixed(rateValue / 10000, precision);
  return rate;
};

function getRepeatString(str= '0', len) {
  let resultStr = '';
  while (resultStr.length < len) {
    resultStr += str;
  }
  return resultStr;
}

/**
 * 非四舍五入的numToFixed
 * @param {number} num
 * @param {number} len
 * @returns {string | number}
 */
function numToFixed(num, len = 2) {
  // 错误兼容
  if (len < 0) {
    return String(num);
  }
  let numString = String(num);
  const numArr = numString.split('.');
  // 处理 len 为0
  if (len === 0) {
    return numArr[0];
  }
  // 非小数兼容
  const pointPosition = numString.indexOf('.');
  if (pointPosition === -1) {
    return `${numString}.${getRepeatString('0', len)}`;
  }

  // 截取数据
  numString = numString.substr(0, pointPosition + len + 1);

  const pointPartLength = numArr[1].length;
  // 判断，需不需要补位
  if (pointPartLength === len) {
    return numString;
  }
  return `${numString}${getRepeatString('0', len - pointPartLength)}`;
}

/**
 * 展示起投，首投，风险等级。
 * 起投和首投相同时，显示起投。 首投为0时，不展示首投。
 * @param {*} - investFrom 起投
 *            - firstBuyAmount 首投
 *            - riskLevel   风险等级
 */
const getTimeLimit = (
  investFrom,
  {
    riskLevel,
    firstBuyAmount,
  }
)=> {
  const resultArr= [];
  let firstAmountTip = '';
  if (firstBuyAmount && firstBuyAmount !== investFrom) {
    firstAmountTip = formatInvestRelyUnit(firstBuyAmount) + '元首投';
  }
  if (firstAmountTip) {
    resultArr.push(firstAmountTip);
  }
  const invetTip = formatInvestRelyUnit(investFrom) + '元起投';
  resultArr.push(invetTip);
  if (riskLevel) {
    const risk = getRiskLevel(riskLevel);
    resultArr.push(risk.level);
  }
  return resultArr;
};

/**
 * 将起投金额格式化为千，万为单位
 *
 * @export {string} money -格式化后的金额字符串
 * @param {number} invest -起投金额
 * @returns
 */
function formatInvestRelyUnit(invest) {
  const investNum = invest / 100 || 0;
  let money = '' + investNum;
  if (investNum) {
    if (investNum >= 10000) {
      money = `${investNum / 10000}万`;
    } else if (investNum >= 1000) {
      money = `${investNum / 1000}千`;
    }
  }
  return money;
}

function getRiskLevel(
  level
){
  let result = {
    level: '错误:没有此风险等级',
    desc: '错误:没有此风险等级',
    investorCondition: '',
  };
  switch (level) {
    case '0':
      result = {
        level: '低风险',
        desc: 'low',
        investorCondition: '保守型',
      };

      break;
    case '1':
      result = {
        level: '中低风险',
        desc: 'low',
        investorCondition: '谨慎型',
      };

      break;
    case '2':
      result = {
        level: '中风险',
        desc: 'normal',
        investorCondition: '稳健型',
      };
      break;
    case '3':
      result = {
        level: '中高风险',
        desc: 'normal',
        investorCondition: '积极型',
      };
      break;
    case '4':
      result = {
        level: '高风险',
        desc: 'high',
        investorCondition: '激进型',
      };
      break;

    default:
      result = {
        level: '高风险',
        desc: 'high',
        investorCondition: '激进型',
      };
  }
  return result;
}

// 获取产品提供方和产品展示样式,默认提供方为众邦银行,样式为定期产品
function getProductStyleCode(proStyleCode) {
  proStyleCode = proStyleCode || '';
  const tmpArray = proStyleCode.split('_'),
    firstLevelCode = tmpArray[0],
    secondLevelCode = tmpArray[1];
  return {
    productStyleCode: {
      fixedLimit: secondLevelCode === '1s', // 固定期产品
      flexibleLimit: secondLevelCode === '2s', // 灵活期限产品
      structureLimit: secondLevelCode === 'jghs', // 结构化产品
    },
    productProviderCode: {
      zBank: firstLevelCode === '03', // 供应商是众邦银行
      yBank: firstLevelCode === '05', // 供应商是亿联银行
      sBank: firstLevelCode === '06', // 供应商是上海银行
    },
  };
}

/**
 * 将后台返回的投资期限单位0，1，2转换成年月日。
 *
 * @param {string} [durationUnit="string"] - 后台返回的投资期限单位，不传返回天
 * @returns {string} - 年||月||日
 */
function getDurationUnit(durationUnit) {
  let unit
  switch (durationUnit) {
    case '1':
      unit = '年';
      break;
    case '2':
      unit = '月';
      break;
    case '0':
    default:
      unit = '天';
  }
  return unit;
}
/**
 * 处理后台返回的数据
 * @param input
 * @param num
 * @returns {*}
 */
function toUnit(input, num = 10000) {
  if (typeof input === 'number') {
    return numDiv(input, num);
  }
  return input;
}

// 乘法
function numMulti(num1, num2){
  let baseNum = 0;
  try {
    baseNum += num1.toString().split('.')[1].length;
  } catch (e) {
  }
  try {
    baseNum += num2.toString().split('.')[1].length;
  } catch (e) {
  }
  return Number(num1.toString().replace('.', '')) * Number(num2.toString()
    .replace('.', '')) / Math.pow(10, baseNum);
}
/**
   * 除法
   * @param num1
   * @param num2
   * @returns {*}
   */
  function numDiv(num1, num2){
    let baseNum1 = 0
    let baseNum2 = 0
    try {
      baseNum1 = num1.toString().split('.')[1].length;
    } catch (e) {
      baseNum1 = 0;
    }
    try {
      baseNum2 = num2.toString().split('.')[1].length;
    } catch (e) {
      baseNum2 = 0;
    }
    const baseNum3 = Number(num1.toString().replace('.', '')),
      baseNum4 = Number(num2.toString().replace('.', ''));
    return numMulti((baseNum3 / baseNum4), Math.pow(10, baseNum2 - baseNum1));
  }

export {
  getSuperscript,
  getWaterMark,
  getShowAlarmValue,
  getYieldRate,
  getTimeLimit,
  getProductStyleCode,
  getDurationUnit,
  toUnit,
  numToFixed
}
