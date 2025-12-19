http.get("/userlist").then(res=>{
    console.log(res);
    let userTb=document.querySelector(".user-tb")
    for(let i in res.data.list){
        console.log(res.data.list[i]);
        userTb.innerHTML+=`<tr>
                            <td>${res.data.list[i].id}</td>
                            <td>${res.data.list[i].name}</td>
                            <td>${res.data.list[i].register_address}</td>
                            <td>${res.data.list[i].ip_address}</td>
                            <td>${res.data.list[i].host_address}</td>
                            <td>${res.data.list[i].login_time}</td>
                            <td>${res.data.list[i].os}</td>
                        </tr>`
    }
    
})