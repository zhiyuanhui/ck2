// 首页统计数据
let sp=document.querySelectorAll(".sp")
http.get("/dashboard").then(res=>{
    console.log(res);
    sp[0].innerHTML=res.data.data.approved_investors
    sp[1].innerHTML=res.data.data.intended_investors
    sp[2].innerHTML=res.data.data.new_investors_today
    sp[3].innerHTML=res.data.data.pending_review_investors
    sp[4].innerHTML=res.data.data.potential_investors
    sp[5].innerHTML=res.data.data.profit_loss
    sp[6].innerHTML=res.data.data.profit_rate
    sp[7].innerHTML=res.data.data.under_review_investors
})

// 柱状图
let leftBar=echarts.init(document.getElementById("echarts-bar"))
let option1={
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow'
    }
  },
  legend: {
    top:"top"
  },
  xAxis: [
    {
      type: 'category',
      data: []
    }
  ],
  yAxis: [
    {
      type: 'value'
    }
  ],
  series: [
    {
      name: '',
      type: 'bar',
      emphasis: {
        focus: 'series'
      },
      data: []
    },
    {
      name: '',
      type: 'bar',
      stack: 'Ad',
      emphasis: {
        focus: 'series'
      },
      data: []
    },
    {
      name: '',
      type: 'bar',
      stack: 'Ad',
      emphasis: {
        focus: 'series'
      },
      data: []
    },
    {
      name: '',
      type: 'bar',
      stack: 'Ad',
      emphasis: {
        focus: 'series'
      },
      data: []
    },
    {
      name: '',
      type: 'bar',
      data: [],
      emphasis: {
        focus: 'series'
      },
      markLine: {
        lineStyle: {
          type: 'dashed'
        },
        data: [[{ type: 'min' }, { type: 'max' }]]
      }
    },
    {
      name: '',
      type: 'bar',
      emphasis: {
        focus: 'series'
      },
      data: []
    }
    
  ]
};

// 折线图
let rightLine=echarts.init(document.getElementById("echarts-line"))
let option2= {
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross',
      label: {
        backgroundColor: '#6a7985'
      }
    }
  },
  legend: {
    data: [],
    top:"top"
  },
  toolbox: {
    feature: {
      saveAsImage: {}
    }
  },
  xAxis: [
    {
      type: 'category',
      boundaryGap: false,
      data: []
    }
  ],
  yAxis: [
    {
      type: 'value'
    }
  ],
  series: [
    {
      name: 'Email',
      type: 'line',
      stack: 'Total',
      areaStyle: {},
      emphasis: {
        focus: 'series'
      },
      data: []
    },
    {
      name: 'Union Ads',
      type: 'line',
      stack: 'Total',
      areaStyle: {},
      emphasis: {
        focus: 'series'
      },
      data: []
    },
    {
      name: 'Video Ads',
      type: 'line',
      stack: 'Total',
      areaStyle: {},
      emphasis: {
        focus: 'series'
      },
      data: []
    },
    {
      name: 'Direct',
      type: 'line',
      stack: 'Total',
      areaStyle: {},
      emphasis: {
        focus: 'series'
      },
      data: []
    },
    {
      name: 'Direct',
      type: 'line',
      stack: 'Total',
      areaStyle: {},
      emphasis: {
        focus: 'series'
      },
      data: []
    },
    {
      name: 'Search Engine',
      type: 'line',
      stack: 'Total',
      label: {
        show: true,
        position: 'top'
      },
      areaStyle: {},
      emphasis: {
        focus: 'series'
      },
      data: []
    }
  ]
};
// 饼图1
let leftPie=echarts.init(document.getElementById("echarts-pie1"))
let option3={
    title:{
        text:""
    },
    tooltip: {
        trigger: 'item'
    },
    legend: {},
    series: [
        {
        name: '投资类型',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        label: {
            show: false,
            position: 'center'
        },
        emphasis: {
            label: {
            show: true,
            fontSize: 40,
            fontWeight: 'bold'
            }
        },
        labelLine: {
            show: false
        },
        data: []
    }
  ]
};
// 饼图2
let rightPie=echarts.init(document.getElementById("echarts-pie2"))

// 请求柱状图数据 折线图数据
http.get("/charts").then(res=>{
    console.log(res);
    // 柱状图数据
    option1.xAxis[0].data=res.data.data.chart1.xAxis
    for(let i in option1.series){
        option1.series[i].name=Object.keys(res.data.data.chart1.series)[i]
        option1.series[i].data=Object.values(res.data.data.chart1.series)[i]
        
    }
    leftBar.setOption(option1)

    // 折线图数据
    option2.xAxis[0].data=res.data.data.chart1.xAxis
    option2.legend.data=Object.keys(res.data.data.chart1.series)
    for(let i in option2.series){
        option2.series[i].name=Object.keys(res.data.data.chart1.series)[i]
        option2.series[i].data=Object.values(res.data.data.chart1.series)[i]
    }
    rightLine.setOption(option2)
    // 饼图 1 数据
    option3.series[0].data=res.data.data.chart2.categories
    option3.title.text=res.data.data.chart2.title
    leftPie.setOption(option3)
    // 饼图2 数据 直接使用option3的结构（相当于option4)
    option3.series[0].data=res.data.data.chart3.categories
    option3.title.text=res.data.data.chart3.title
    // 通过对象访问的形式 直接设置option配置的属性
    option3.series[0].itemStyle={
        borderRadius: 10,
        borderColor: '#fff',
        borderWidth: 2
    }
    rightPie.setOption(option3)
})

