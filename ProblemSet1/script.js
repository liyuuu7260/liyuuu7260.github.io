var pic1 = "🐔 ✈️ 🐕 🦘";
var idiom1 = "鸡飞狗跳";
var pic2 = "🖌️ 🐍 ➕ 🦶";
var idiom2 = "画蛇添足";
var pic3 = "🐂 🎹";
var idiom3 = "对牛弹琴";

var pass = 1;

function check(){
    var input = document.getElementById("answer").value;
    var result = document.getElementById("result");

    if(pass == 1){
        if(input == idiom1){
            result.innerHTML = "答对了!进入第二关";
            document.getElementById("pic").innerHTML = pic2;
            document.getElementById("answer").value = "";
            pass = 2;
        }else{
            result.innerHTML = "答错了，再想想看呀";
        }
    }
    else if(pass == 2){
        if(input == idiom2){
            result.innerHTML = "答对了！进入第三关";
            document.getElementById("pic").innerHTML = pic3;
            document.getElementById("answer").value = "";
            pass = 3;
        }else{
            result.innerHTML = "答错了，再想想看呀";
        }
    }

    else if(pass == 3){
        if(input == idiom3){
            result.innerHTML = "答对了！";
            document.getElementById("pic").innerHTML = "🎉";
            document.getElementById("answer").value = "";
            alert("恭喜你全部答对！");
            pass = 4;
        }else{
            result.innerHTML = "答错了，再想想看呀";
        }
    }


    else{
        result.innerHTML = "已经全部答完了";
        }
   }
