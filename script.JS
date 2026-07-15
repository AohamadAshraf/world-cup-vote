// ================= العناصر =================

const startBtn = document.getElementById("startBtn");

const welcome = document.getElementById("welcome");

const register = document.getElementById("register");

const prediction = document.getElementById("prediction");

const registerForm = document.getElementById("registerForm");

const registerMessage = document.getElementById("registerMessage");

const teams = document.querySelectorAll(".team");

const voteMessage = document.getElementById("voteMessage");

let voted = false;



// ================= زر ابدأ التحدي =================


startBtn.onclick = function(){

    welcome.style.display = "none";

    register.style.display = "flex";

};





// ================= إنشاء الحساب =================

// ================= إنشاء الحساب =================


registerForm.onsubmit = function(event){

    event.preventDefault();


    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let password = document.getElementById("password").value;

    let confirmPassword = document.getElementById("confirmPassword").value;



    // رسالة خطأ

    function showError(text){

        registerMessage.className = "error-message";

        registerMessage.innerHTML = text;

    }



    // رسالة نجاح

    function showSuccess(text){

        registerMessage.className = "success-message";

        registerMessage.innerHTML = text;

    }




    if(name === "" || email === "" || password === "" || confirmPassword === ""){


        showError("⚠️ من فضلك املأ جميع البيانات");


        return;


    }





    if(password.length < 6){


        showError("🔒 كلمة المرور يجب أن تكون 6 أحرف على الأقل");


        return;


    }





    if(password !== confirmPassword){


        showError("❌ كلمة المرور غير متطابقة");


        return;


    }





fetch("/register",{

    method:"POST",

    headers:{
        "Content-Type":"application/json"
    },

    body:JSON.stringify({

        name:name,

        email:email,

        password:password

    })

})
.then(response=>response.json())

.then(data=>{


    showSuccess("✅ تم إنشاء الحساب بنجاح");


});


    setTimeout(function(){


        register.style.display="none";


        prediction.style.display="flex";


    },1500);



};

// ================= اختيار المنتخب =================



teams.forEach(function(team){



    team.onclick=function(){



        if(voted){


            alert("لقد اخترت منتخب بالفعل");


            return;


        }




        let country = team.dataset.team;



        let answer = confirm(

            "هل أنت متأكد من اختيار منتخب " 
            + country 
            + " ؟"

        );




        if(answer){



            voted=true;



            team.style.border="4px solid #00ff88";

            team.style.transform="scale(1.08)";



            team.innerHTML += `

            <div class="check">

            ✅

            </div>

            `;




            voteMessage.innerHTML =

            "🏆 تم تسجيل اختيارك: " + country;




            teams.forEach(function(other){



                if(other !== team){


                    other.style.opacity="0.4";

                    other.style.pointerEvents="none";


                }



            });



        }



    };



});