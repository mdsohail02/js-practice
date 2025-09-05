const promiseOne = new Promise(function(resolve, reject){
  //do async task
  // DB calls , cryptography, Networking
  setTimeout(function(){
    console.log('Async task is complete');
    resolve()
    
  }, 1000)
})

promiseOne.then(function(){
  console.log("promise conmused");
  
})

new Promise(function(resolve,reject){
  setTimeout(function(){
    console.log("async task 2");
    resolve()
  },1000)
})

.then(function(){
    console.log("promise 2 consumed");
    
})

const promiseThree = new Promise(function(resolve,reject){
  setTimeout(function(){
  resolve({username: "chai", chai: "chaiaurcode.com"})
  },1000)
})

promiseThree.then(function(user){
  console.log(user);
  
})

const proimseFour = new Promise(function(resolve, reject){
  setTimeout(function(){
    let eorror = false
    if(!eorror){
      resolve({username: "sohail", passwor: "123456"})
    }else {
      reject('EORROR something went wrong')
    }



  },2000)
})

proimseFour
.then((user) => {
     console.log(user);
     return user.username
     
} )
.then((username) => {
  console.log(username);
  
})
.catch(function (error){
  console.log(error);
  
})
.finally(() =>
  console.log("the promised is either resolved or, rejected")
)



