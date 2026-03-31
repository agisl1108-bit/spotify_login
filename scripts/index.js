// id:admin, pw:1234
// 위 정보가 하나라도 틀리다면 로그인 실패
// 위 정보가 모두 맞으면 로그인 성공
// 위 정보 중 하나라도 미입력 시 입력하라는 경고
// 아이디 미입력하고 버튼을 누르면 아이디 입력경고
// 비번 미입력하고 버튼을 누르면 비번 입력경고
const userId = document.querySelector('#user_name');
const userPw = document.querySelector('#user_pwd');
const loginBtn = document.querySelector('#sign_in_btn');
const errorMsg = document.querySelectorAll('.error_msg_g .err');
console.log(userId, userPw, loginBtn, errorMsg[0], errorMsg[1], errorMsg[2]);
loginBtn.addEventListener('click',function(){
    // 클릭했을때 실행되는 함수위치
    // console.log('클릭확인');
    // 아이디 미입력 버튼 누를 시 경고 출력
    const idChk = userId.value;
    const pwChk = userPw.value;
    // if(idChk == '') errorMsg[0].style.display = 'block';
    // if(pwChk == '') errorMsg[1].style.display = 'block';
    // if~else 활용 한세트 조건문 만들기
    if(idChk == '') {// 아이디 입력값이 빈문자열이면 참
        errorHide();
        errorMsg[0].style.display = 'block';
    }else if(pwChk == '') {// 아이디값이 빈문자열이 아니고 비밀번호값이 빈문자열이면 참
        errorHide();
        errorMsg[1].style.display = 'block';
    }else if(idChk != 'admin' || pwChk != 1234) {// 아이디 입력값이 admin이 아니면 참
        errorHide();
        errorMsg[2].style.display = 'block';
    }else if(idChk == 'admin' && pwChk == 1234) {// id, pw 모두 일치하면 참
    // }else {// 위 모든 조건이 거짓일 때 출력
        errorHide();
        alert('로그인 성공')
    }
})

function errorHide(){
    errorMsg[0].style.display = 'none';
    errorMsg[1].style.display = 'none';
    errorMsg[2].style.display = 'none';
    return;
}