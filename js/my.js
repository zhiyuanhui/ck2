http.get("/userinfo").then(res=>{
    console.log(res);
    // 个人信息
    document.querySelector("my-name").innerHTML=`
        <p>姓名:${res.data.list.username}</p>
        <p>昵称:${res.data.list.nickname}</p>
        <p>投资年限:${res.data.list.invest_years}</p>
        <p>绑定邮箱:${res.data.list.email}</p>
        <p>绑定手机:${res.data.list.phone}</p>
        <div class="d-grid gap-2">
        <button class="btn btn-info">签到有奖</button>
        </div>
    `
    // 可用资产
    document.querySelector(".available").innerHTML=res.data.list.available_cash+" 元"
    // 关注数量和粉丝数
    document.querySelector(".fans").innerHTML=`
        <a href="">
            <b>${res.data.list.invest_count}</b>
            <span>投资数量</span>
        </a>
        <a href="">
            <b>${res.data.list.following_count}</b>
            <span>关注的人</span>
        </a>
        <a href="">
            <b>${res.data.list.follower_count}</b>
            <span>粉丝</span>
        </a>
    `
    // 个人资产
    document.querySelector(".b1").innerHTML=res.data.list.expected_return
    document.querySelector(".b2").innerHTML=res.data.list.total_assets
    document.querySelector(".b3").innerHTML=res.data.list.earned_return
    document.querySelector(".b4").innerHTML=res.data.list.pending_assets
})