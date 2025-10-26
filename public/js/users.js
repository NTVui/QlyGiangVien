//Chức năng gửi yêu cầu
const listBtnAddFriend = document.querySelectorAll("[button-add-friend]")
if(listBtnAddFriend){
    listBtnAddFriend.forEach(button =>{
        //console.log(button) Lấy ra các user đang có button add
        button.addEventListener("click", ()=>{
            button.closest(".box-user").classList.add("add")
            const userId = button.getAttribute("button-add-friend")
            //console.log(userId)
            socket.emit("CLIENT_ADD_FRIEND", userId)
        })
    })
}
//Hết chức năng gửi yêu cầu

//Chức năng hủy gửi yêu cầu
const listBtnCancelFriend = document.querySelectorAll("[button-cancel-friend]")
if(listBtnCancelFriend){
    listBtnCancelFriend.forEach(button =>{
        //console.log(button) Lấy ra các user đang có button add
        button.addEventListener("click", ()=>{
            button.closest(".box-user").classList.remove("add")
            const userId = button.getAttribute("button-cancel-friend")
            //console.log(userId)
            socket.emit("CLIENT_CANCEL_FRIEND", userId)
        })
    })
}
//Hết chức năng hủy gửi yêu cầu

//Chức năng từ chối kết bạn
const listBtnRefuseFriend = document.querySelectorAll("[button-refuse-friend]")
if(listBtnRefuseFriend){
    listBtnRefuseFriend.forEach(button =>{
        //console.log(button) Lấy ra các user đang có button add
        button.addEventListener("click", ()=>{
            button.closest(".box-user").classList.add("refuse")
            const userId = button.getAttribute("button-refuse-friend")
            //console.log(userId)
            socket.emit("CLIENT_REFUSE_FRIEND", userId)
        })
    })
}
//Hết chức năng từ chối kết bạn

//Chức năng chấp nhận kết bạn
const listBtnAcceptFriend = document.querySelectorAll("[button-accept-friend]")
if(listBtnAcceptFriend){
    listBtnAcceptFriend.forEach(button =>{
        //console.log(button) Lấy ra các user đang có button add
        button.addEventListener("click", ()=>{
            button.closest(".box-user").classList.add("accepted")
            const userId = button.getAttribute("button-accept-friend")
            //console.log(userId)
            socket.emit("CLIENT_ACCEPT_FRIEND", userId)
        })
    })
}
//Hết chức năng chấp nhận kết bạn