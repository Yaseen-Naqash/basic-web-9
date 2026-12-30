// // // print('hello world')
// // console.log('hello world')
// // // if reza is over 18 yearsold and he is a staff, print a triangle in console
// // name = 'reza'
// // age = 18
// // // let x = 12;
// // // const y = 20
// // isStaff = false
// // passedCourses = ['java', 'Python', 'WordPress', 'Kotlin']
// // rate = 4.78
// // scores = {
// //     'java': 18,
// //     'Python': 20,
// //     'Wordpress': 16,
// //     'Kotlin': 17,
// // }
// // console.log(`kotlin score is : ${scores['Kotlin']}`)
// // console.log(`name is : ${name}`)
// // // if reza is over 18 yearsold and he is a staff, print a triangle in console
// // row = '*************' + '*'

// // firstname = 'ahamd'
// // lastname = 'forooghi'
// // full_name = firstname+lastname
// // for(i=0;i>10;i++){

// //     for(j=0;j<10;j++){
// //         console.log(`${i*j}`)
// //     }


// // }
// // // if reza is over 18 yearsold and he is a staff, print a triangle in console
// // if (age < 10){

// // }
// // else if (age=15){

// // }
// // else{
    
// // }


// // // if reza is over 18 yearsold and he is a staff, print a triangle in console

// // if (age > 18){

// // }
// // row = ''
// // for(i=0; i<age; i++){
// //     for(j=0; j<i; j++){
// //         row+='*'
// //     }

// //     console.log(row)
// //     row=''
// // }


// // // def something(a, b, c):
// // //     return a+b+c


// function somehitng(a, b, c){
//  return a+b+c   
// }

// console.log(somehitng(4,2,2))

// function open_modal(){
//     document.getElementById('modal').style.display = 'flex'

// }

// function close_modal(){
//     document.getElementById('modal').style.display = 'none'

// }
// // =========================================

function toggle_modal(){
    x = document.getElementById('modal')
    x.classList.toggle('active')
    document.getElementById('overlay').classList.toggle('active')

    
}


function open_card(){
    document.getElementById('bigCard').classList.toggle('active')

}





// slider
counter = 0
totalimages = document.querySelectorAll('.slider-images').length
slider = document.getElementById('slider')
function left(){
    counter +=1
    if(counter>totalimages-1){
        counter = 0;
    }
    slider.style.transform = `translateX(${counter}00vw)`
}
function right(){
    counter -=1
    if(counter<0){
        counter = totalimages-1;
    }
    slider.style.transform = `translateX(${counter}00vw)`
}
setInterval(left,5000)
// setTimeout()


function show_search_box(){
    document.getElementById('searchbox').style.display = 'flex'
}
function hide_search_box(){
    document.getElementById('searchbox').style.display = 'none'
}

document.getElementById('searchInput').addEventListener('focus',show_search_box)
document.getElementById('searchInput').addEventListener('focusout',hide_search_box)


