// 创建一个axios实例
let http=axios.create({
    // 基本的url配置 也就是所有的请求的公共前缀
    baseURL:"http://127.0.0.1:8900/api",
    timeout:5000
})
// 请求拦截器  在请求之前拦截一下 携带什么样的数据
// 添加请求拦截器
http.interceptors.request.use(function (config) {
    // console.log(config);
    // 在发送请求之前做些什么  把token放到请求头上
    config.headers.Authorization=`Bearer ${localStorage.getItem("token")}`
    return config;
  }, function (error) {
    // 对请求错误做些什么
    return Promise.reject(error);
});
// 添加响应拦截器
http.interceptors.response.use(function (response) {
    // console.log(response.data);
    // 对响应数据做点什么
    return response;
  }, function (error) {
    // 对响应错误做点什么
    return Promise.reject(error);
  });
// 常规写法 放到请求地址的后面 ，
// {
//     headers:{
//         Authorization:`Bearer ${localStorage.getItem("token")}`
//     }
// }
// 验证token  有没有登录
http.get("/user").then(res=>{
    console.log(res);
    document.querySelector(".index-user").innerHTML=res.data.data.user_name
}).catch(err=>{
    console.log(err);
    if(err.status==403){
        location.assign("http://127.0.0.1:5500/login.html")
    }
})

