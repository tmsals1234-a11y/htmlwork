
    /*
    const lis = document.querySelectorAll("header li");

        // AJAX로 HTML 페이지 불러오기
        function loadPage(page) {
            const xhttp = new XMLHttpRequest();

            xhttp.open("GET", page);
            xhttp.send();

            xhttp.onreadystatechange = function() {
                if (xhttp.readyState == 4) {
                    const main = document.getElementById("main");

                    if (xhttp.status == 200) {
                        main.innerHTML = xhttp.responseText;
                    }
                    else {
                        main.innerHTML = "페이지를 불러올 수 없습니다.";
                    }
                }
            };
        }

        // 메뉴 클릭 이벤트
        lis.forEach(element => {
            element.addEventListener("click", function(e) {

                console.log(element.textContent);
                console.log(e.target.textContent);

                let page = "";

                if (element.textContent == "홈") {
                    page = "main.html";
                }
                else if (element.textContent == "로그인") {
                    page = "login.html";
                }
                else if (element.textContent == "회원가입") {
                    page = "member.html";
                }
                else if (element.textContent == "게시판") {
                    page = "board.html";
                }

                if (page != "") {
                    loadPage(page);
                }
            });
        });

        // 홈페이지 처음 실행 시 메인 화면 표시
        loadPage("main.html");

        // 질문하기 버튼 클릭 이벤트
        document.getElementById("main").addEventListener("click", function(e) {

            if (e.target.id == "askBtn") {

                const question = document.getElementById("question").value;
                const recv = document.getElementById("recv");

                if (question.trim() == "") {
                    recv.textContent = "질문을 입력하세요.";
                    return;
                }

                recv.textContent = "답변 생성 중...";

                const xhr = new XMLHttpRequest();

                xhr.open("POST", "http://127.0.0.1:3000/chat");

                xhr.setRequestHeader("Content-Type", "application/json");

                xhr.send(JSON.stringify({
                    question: question
                }));

                xhr.onreadystatechange = function() {
                    if (xhr.readyState == 4) {
                        if (xhr.status == 200) {
                            try {
                                const data = JSON.parse(xhr.responseText);
                                recv.textContent = data.choices[0].message.content;
                            }
                            catch (error) {
                                recv.textContent = "응답 처리 오류";
                            }
                        }
                        else {
                            recv.textContent = "오류: " + xhr.responseText;
                        }
                    }
                };
            }
        });*/


    function sendQuestion(){
        const result=document.getElementById("result");
        const question=document.getElementById("question");
        // if (question.textContent.trim() !==" "){
        // <textarea> </textarea>는 태그가 열고 닫음에도 불구하고 value를 사용한다.
        
        if (question.value.trim() !==""){
            // alert("내용이 있네");
            const body = {"model": "k-exaone_v2.5","message": [{"role": "system","content":"당신은 간결하고 정확하게 답변하는 기술 어시스턴트입니다. 답변시 한글로 답변"},
            {"role": "user","content": `${question.value.trim()} 100자 이내 답변`}]
            ,"max_tokens": 2048,
            "temperature": 0.7
            };
        
    apikey = "sk-5fQI28Nqr-7f4DYD6o3L7DY7b2_19YnDZrwj-U7B2bA"
        xhttp = new XMLHttpRequest();
        xhttp.open("post", "http://127.0.0.1:3000/api/chat",true);
        xhttp.setRequestHeader("Authorization", `Bearer ${apikey}`);
        xhttp.setRequestHeader("Content-Type","application/json");
        xhttp.send(JSON.stringify(body));
        xhttp.onload=function(){
            obj = JSON.parse(xhttp.responseText); 
            result.textContent= obj.choices[0]["message"]["content"].trim();
        }
    
    }else{
            alert("내용 없네");
            question.focus();
            return;
        }
    }