const express = require("express");
const path = require('path');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');


const app = express();

//默认的电话号码
let tell_num = "13710001000";
//默认的短信验证码
let mark_num = "687966";
//默认的账号
let user_name = "680069001";
//默认的密码
let password = "66666666";
//默认的图形验证码
let code = "abcd";
//token码
const secretKey = 'Kw_ImmT-n6qWa78YPoN5iWqFnff6VTKhPAX6SH2zHrm+Z2yapyTovJRn/St9hn8EIrm4L75nvCy7qHTvsBfgR2K8HawoLpHkS93';

//跨域处理
// 跨域设置
app.use(cors({
	origin: '*',
	methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
	credentials: true,
	optionsSuccessStatus: 200,
	allowedHeaders: 'Content-Type,Authorization,Accept',
}));

// 静态图片路由
/*
//const imagesCategory = path.join(__dirname, 'images', 'category');
//app.use('/images/category', express.static(imagesCategory));
// 动态图片路由
// app.get('/images/category/:imageName', (req, res) => {
// 	res.setHeader('Access-Control-Allow-Origin', '*');
// 	const imageName = req.params.imageName;
// 	const imagePath = path.join(imagesCategory, imageName);
// 	res.sendFile(imagePath);
// });
 */


//获取短信验证码数据
app.get("/get_tell_mark", (req, res) => {
	mark_num = Math.floor(Math.random() * 900000) + 100000;

	res.send({
		"status": 200,
		"message": "短信验证码发送成功！",
		"err": 0
	})
	console.log("短信验证码为：" + mark_num);
})

//获取4位图形验证码
app.get("/get_code", (req, res) => {
	//模拟生成随机的4位验证码
	code = "";
	const characters = 'abcdefghijklmnopqrstuvwxyz0123456789';
	const charactersLength = characters.length;
	for (let i = 0; i < 4; i++) {
		const randomIndex = Math.floor(Math.random() * charactersLength);
		code += characters[randomIndex];
	}

	res.send({
		"status": 200,
		"message": "获取图形验证码成功！",
		"code": code
	})
})

// 使用 body-parser 中间件解析 POST 请求的请求体
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

//登录电话和短信验证码登录功能
app.post("/login_tell", (req, res) => {
	if (req.body.mark1 == mark_num) {
		tell_num = req.body.tell;
		const user = {
			tell_num,
			user_name,
		};
		const token = jwt.sign(user, secretKey, { expiresIn: '12h' });
		res.send({
			"status": 200,
			"message": "成功！",
			"token": token
		})
	} else {
		res.send({
			"status": 403,
			"message": "服务器拒绝！验证码错误！",
			"type": 1
		})
	}

})
//账号密码登录功能
app.post("/login_pwd", (req, res) => {
	if (req.body.username == user_name && req.body.password == password && req.body.mark2 == code) {
		const user = {
			tell_num,
			user_name,
		};
		const token = jwt.sign(user, secretKey, { expiresIn: '12h' });
		res.send({
			"status": 200,
			"message": "成功！",
			"token": token
		})
	} else {
		res.send({
			"status": 403,
			"message": "服务器拒绝！账号、密码或验证码错误！",
			"type": 1
		})
	}
})

// 验证 Token 的中间件
function verifyToken(req, res, next) {
	// 从请求头中获取 token（推荐使用 Authorization: Bearer <token>）
	const authHeader = req.headers['authorization'];
	const token = authHeader && authHeader.split(' ')[1]; // 'Bearer token'

	if (!token) {
		return res.status(401).json({
			status: 401,
			message: '访问被拒绝，缺少 Token',
			type: 2
		});
	}

	// 验证 Token 是否有效
	jwt.verify(token, secretKey, (err, user) => {
		if (err) {
			// 常见错误：过期或签名无效
			if (err.name === 'TokenExpiredError') {
				return res.status(403).json({
					status: 403,
					message: 'Token 已过期，请重新登录',
					type: 3
				});
			} else {
				return res.status(403).json({
					status: 403,
					message: '无效的 Token',
					type: 3
				});
			}
		}

		// 将解码后的用户信息挂载到 req 对象上，供后续处理函数使用
		req.user = user;
		next(); // 继续执行下一个中间件或路由处理函数
	});
}

// 所有以 /api/ 开头的接口都需要验证 token
// app.use('/api', verifyToken);

// 后面定义的所有 /api/xxx 路由都会自动校验 token
app.get('/api/user', (req, res) => {
	//res.json({ data: req.user });
	res.send({
		"status": 200,
		"message": "成功！",
		"data": req.user
	})
});

//导入banner轮播
const banner = require("./data/banner.json");
//获取轮播
app.get("/banner", (req, res) => {
	res.send({
		"status": 200,
		"message": "获取banner数据成功！",
		"list": [...banner]
	})
})


// 获取用户信息
const userInfo = require("./data/userinfo.json");
let userdata = userInfo[0];
app.get("api/userinfo", (req, res) => {
	res.send({
		"status": 200,
		"message": "获取用户信息成功！",
		"list": userdata
	})
});

// 获取后台首页统计数据
const dashboard = require("./data/dashboard.json");
app.get("/api/dashboard", (req, res) => {
	res.send({
		"status": 200,
		"message": "获取首页统计数据成功！",
		"data": dashboard
	})
});

// 获取首页图表数据
const charts = require("./data/charts.json");
app.get("/api/charts", (req, res) => {
	res.send({
		"status": 200,
		"message": "获取图表数据成功！",
		"data": charts
	})
});

// 获取用户列表
const userList = require("./data/userlist.json");
app.get("/api/userlist", (req, res) => {
	res.send({
		"status": 200,
		"message": "获取用户列表成功！",
		"list": [...userList]
	})
});

// 获取资金流水
const transactions = require("./data/transactions.json");
app.get("/api/transactions", (req, res) => {
	res.send({
		"status": 200,
		"message": "获取资金流水成功！",
		"list": [...transactions]
	})
});

// 获取支付单据
const payments = require("./data/payments.json");
app.get("/api/payments", (req, res) => {
	res.send({
		"status": 200,
		"message": "获取支付单据成功！",
		"list": [...payments]
	})
});

// 获取信息列表
const messages = require("./data/messages.json");
app.get("/api/messages", (req, res) => {
	res.send({
		"status": 200,
		"message": "获取信息列表成功！",
		"list": messages
	})
});

// 获取省份投资数据
const provinceInvest = require("./data/province_invest.json");
app.get("/api/provinceInvest", (req, res) => {
	res.send({
		"status": 200,
		"message": "获取省份投资数据成功！",
		"list": provinceInvest
	})
});

// 获取区域投资数据
const regionInvest = require("./data/region_invest.json");
app.get("/api/regionInvest", (req, res) => {
	res.send({
		"status": 200,
		"message": "获取区域投资数据成功！",
		"list": regionInvest
	});
});

// 获取投资分布数据
app.get("/api/investDistribution", (req, res) => {
  res.send({ status: 200, message: "获取投资分布数据成功", list: require("./data/invest_distribution.json") });
});
// 获取项目分布数据
app.get("/api/projectDistribution", (req, res) => {
  res.send({ status: 200, message: "获取项目分布数据成功", list: require("./data/project_distribution.json") });
});
// 获取收支统计数据
app.get("/api/incomeExpenseStatistics", (req, res) => {
  res.send({ status: 200, message: "获取收支统计数据成功", list: require("./data/income_expense_statistics.json") });
});




// 存放图片的目录
const images = path.join(__dirname, 'images');
// 设置静态文件目录
app.use('/images', express.static(images));

app.listen(8900, () => {
	console.log("服务器启动成功！");
	console.log("");
	console.log("----------------------------------------------");
	console.log("****************基础登录功能*******************");
	console.log("----------------------------------------------");
	console.log("get 127.0.0.1:8900/get_tell_mark 获取短信验证码");
	console.log("get 127.0.0.1:8900/get_code 获取4位图形验证码");
	console.log("post 127.0.0.1:8900/login_tell 手机号+短信验证码登录 请求数据：data:{tell:***,mark1:***}");
	console.log("post 127.0.0.1:8900/login_pwd 账号+密码+验证码登录 请求数据：data:{username:***,password:***,mark2:***}");
	console.log("默认账号：" + user_name + "，默认密码：" + password);
	console.log("");
	console.log("----------------------------------------------");
	console.log("********所有 /xxx 路由都不需要校验 token********");
	console.log("----------------------------------------------");
	console.log("get 127.0.0.1:8900/banner 获取轮播信息");
	console.log("");
	console.log("----------------------------------------------");
	console.log("******所有 /api/xxx 路由都会自动校验 token******");
	console.log("----------------------------------------------");
	console.log("get 127.0.0.1:8900/api/user 校验token返回登录用户");
	console.log("get 127.0.0.1:8900/api/userinfo 获取用户详细信息");
	console.log("get 127.0.0.1:8900/api/dashboard 获取后台首页统计数据");
	console.log("get 127.0.0.1:8900/api/charts 获取首页图表数据");
	console.log("get 127.0.0.1:8900/api/userlist 获取用户列表");
	console.log("get 127.0.0.1:8900/api/transactions 获取资金流水");
	console.log("get 127.0.0.1:8900/api/payments 获取支付单据");
	console.log("get 127.0.0.1:8900/api/messages 获取信息列表");
	console.log("get 127.0.0.1:8900/api/provinceInvest 获取省份投资数据");
	console.log("get 127.0.0.1:8900/api/regionInvest 获取区域投资数据");
	console.log("get 127.0.0.1:8900/api/investDistribution 获取投资分布数据");
	console.log("get 127.0.0.1:8900/api/projectDistribution 获取项目分布数据");
	console.log("get 127.0.0.1:8900/api/incomeExpenseStatistics 获取收支统计数据");
})