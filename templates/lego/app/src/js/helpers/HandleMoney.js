//转换“分”单位到“元”
export function toYuan(money = 0, dividend = 100) {
  if (isNumber(money)) {
    return numDiv(money, dividend);
    // return numDiv(money, 100);
  } else {
    return money;
  }
}

//显示万分转百分
// export function millionToPercent(money, digits) {
//   if (isNumber(money)) {
//     let num = numDiv(money, 10000);
//     if(!digits) return num
//     else
//   } else {
//     return money;
//   }
// }

// app.filter("millionToPercent", [
//   "helper",
//   "$filter",
//   function(helper, $filter) {
//     var filter = function(input, digits) {
//       if (angular.isUndefined(input)) {
//         return input;
//       }
//       var num = helper.numDiv(input, 10000);
//       if (!digits) {
//         return num;
//       } else {
//         return $filter("fixed")(num, digits);
//       }
//     };
//     return filter;
//   }
// ]);

function numDiv(num1, num2) {
  //除法
  var baseNum1 = 0,
    baseNum2 = 0;
  var baseNum3, baseNum4;
  try {
    baseNum1 = num1.toString().split(".")[1].length;
  } catch (e) {
    baseNum1 = 0;
  }
  try {
    baseNum2 = num2.toString().split(".")[1].length;
  } catch (e) {
    baseNum2 = 0;
  }
  baseNum3 = Number(num1.toString().replace(".", ""));
  baseNum4 = Number(num2.toString().replace(".", ""));

  return numMulti(baseNum3 / baseNum4, Math.pow(10, baseNum2 - baseNum1));
}

function isNumber(o) {
  //是否数字
  return Object.prototype.toString.call(o).slice(8, -1) === "Number";
}

function numMulti(num1, num2) {
  //乘法
  var baseNum = 0;
  try {
    baseNum += num1.toString().split(".")[1].length;
  } catch (e) {}
  try {
    baseNum += num2.toString().split(".")[1].length;
  } catch (e) {}
  return (
    (Number(num1.toString().replace(".", "")) *
      Number(num2.toString().replace(".", ""))) /
    Math.pow(10, baseNum)
  );
}
