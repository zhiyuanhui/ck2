$(function () {
    $(".btn-yzm").click(() => {
        $.ajax({
            url: "http://127.0.0.1:8900/get_code",
            type: "get",
            success: res => {
                console.log(res);
                if (res.status == 200) {
                    $(".btn-yzm").html(res.code)
                    $(".mask").show().html(res.message)
                    setTimeout(() => {
                        // 500毫秒后 隐藏 跳转
                        $(".mask").hide()

                    }, 500)
                }
            }
        })
    })

    $(".btn-login").click(() => {
        console.log($("#exampleCheck1:checked")[0]);
        // 判断 如果同意协议 才能执行下一步 验证
        if ($("#exampleCheck1:checked")[0]) {
            let user = $("#username").val()
            let pass = $("#password").val()
            // 用户名验证
            if (user.length < 2 || user.length > 12) {
                $("#userHelp").css({ "opacity": 1 })
                return;
            } else {
                $("#userHelp").css({ "opacity": 1 }).html("ok")
            }
            // 密码验证  正则
            let PassP = /^[0-9a-zA-Z]{6,18}$/
            if (!PassP.test(pass)) {
                $("#passwordHelpBlock").css({ "opacity": 1 })
                return;
            } else {
                $("#passwordHelpBlock").css({ "opacity": 1 }).html("ok")
            }
            // 验证码长度 4位
            if ($("#code").val().length != 4) {
                $(".codeHelp").css({ "opacity": 1 })
                return;
            }
            // 验证成功后  发送ajax请求 把数据发送给后台
            // 然后根据后台的提示 执行操作
            $.ajax({
                url: "http://127.0.0.1:8900/login_pwd",
                data: {
                    username: user,
                    password: pass,
                    mark2: $("#code").val()
                },
                type: "post",
                success: res => {
                    console.log(res);
                    if (res.status == 200) {
                        // 成功后 提示 跳转
                        $(".mask").show().html(res.message)
                        // 把token和username存到本地存储中
                        localStorage.setItem("token", res.token)
                        localStorage.setItem("username", user)
                        setTimeout(() => {
                            // 500毫秒后 隐藏 跳转
                            $(".mask").hide()
                            location.assign("./index.html")
                        }, 500)
                    }
                }
            })
        } else {
            alert("请同意协议")
        }

    })
})
// 短信验证码
$(".btn-dx").click(() => {
    $.ajax({
        url: "http://127.0.0.1:8900/get_tell_mark",
        type: "get",
        success: res => {
            console.log(res);
            if (res.status == 200) {
                $(".mask").show().html(res.message)
                setTimeout(() => {
                    $(".mask").hide()
                }, 500)
            }
        }
    })
})
// 手机号登录
$(".btn-tel").click(() => {
    // 手机号验证
    let telP = /^1[3-9][0-9]{9}$/
    if (!telP.test($("#tel").val())) {
        $("#telHelp").css({ "opacity": 1 })
        return;
    }
    // 短信验证码 验证
    if ($("#tel-code").val().length!=6) {
        $(".tel-yz").css({ "opacity": 1 })
        return;
    }
    // 发送ajax请求
    $.ajax({
        url: "http://127.0.0.1:8900/login_tell",
        type: "post",
        data: {
            // 根据接口要求 携带的数据
            tell: $("#tel").val(),
            mark1: $("#tel-code").val()
        },
        success: res => {
            console.log(res);
            if (res.status == 200) {
                // 成功后 提示 跳转
                $(".mask").show().html(res.message)
                // 把token和username存到本地存储中
                localStorage.setItem("token", res.token)
                localStorage.setItem("username",$("#tel").val())
                setTimeout(() => {
                    // 500毫秒后 隐藏 跳转
                    $(".mask").hide()
                    location.assign("./index.html")
                }, 500)
            }
        }
    })
})