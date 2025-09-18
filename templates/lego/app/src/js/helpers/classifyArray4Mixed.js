const classifyArray4Mixed = {
  // 理财产品
  10: {
    '00': 'LI_CAI',
    // 基金
    10: {
      '00': 'dueOnDemand',
    },
    // 资产管理
    14: {
      '00': 'fixedPeriod',
      '19': 'fixedPeriod privatePro',
    },
    // 银行理财产品 现在没有
    16: {
      '00': 'YIN_HANG_LI_CAI',
    },
    // 黄金
    19: {
      '00': 'nobleMetal',
    },
    // 养老保障产品 现在没有
    20: {
      '00': 'YANG_LAO_BAO_ZHANG',
    },
    // 债权转让产品
    21: {
      '00': 'fixedPeriod wilful',
    },
    // 固定收益类
    22: {
      '00': 'fixedPeriod',
      10: {
        '00': 'fixedPeriod',
      },
      11: {
        '00': 'fixedPeriod',
      },
      12: {
        '00': 'fixedPeriod',
      },
      13: {
        '00': 'fixedPeriod',
      },
      14: {
        '00': 'wilful fixedPeriod',
      },
      15: {
        '00': 'fixedPeriod',
      },
    },
    // 衍生品类
    23: {
      '00': 'fixedPeriod structure',
      10: {
        '00': 'fixedPeriod structure',
      },
      11: {
        '00': 'fixedPeriod structure',
      },
    },
    // 基金和类基金
    24: {
      '00': 'dueOnDemand',
      10: {
        '00': 'dueOnDemand',
        10: 'dueOnDemand moneyFund',
      }, // 后面为测试代码，替换为富盈7号的四级分类
      11: {
        11: 'fuyingqihao',
        12: 'pinganjintong fuyingqihao',
      },
    },
  },
};

export default classifyArray4Mixed