let currentQuestion = 0;
let userAnswers = Array(10).fill(null);
const questionHeight = 300;

// public/javascripts/quiz.js
document.addEventListener('DOMContentLoaded', () => {
  fetch('/quiz/questions')
    .then(response => response.json())
    .then(questions => {
      const container = document.getElementById('questions-container');
      let currentQuestion = 0;
      let isSubmitted = false;
      const userAnswers = new Array(questions.length).fill(null);

      function renderQuestion() {
        const q = questions[currentQuestion];
        container.innerHTML = `
          <div class="card-body" id="questions-wrapper">
            <h3 class="mb-3">Question ${currentQuestion + 1} of ${questions.length}: <span class="question-text">${q.text}</span></h3>
            
            <div class="list-group">
              ${q.options.map((option, i) => `
                <div class="list-group-item list-group-item-action" aria-current="true">
                  <div class="form-check">
                    <input class="form-check-input" type="radio" name="answer" value="${option}" id="option${i}" ${userAnswers[currentQuestion] === option ? 'checked' : ''}>
                    <label class="form-check-label" for="option${i}">${option}</label>
                  </div>
                </div>
              `).join('')}
            </div>
        `;

        // GSAP animation
        if (currentQuestion + 1 === 5) {
          // 清空 questions-container2
          const container = document.getElementById("questions-container2");
          container.innerHTML = "";

          // 创建并插入 <style> 标签
          const style = document.createElement("style");
          style.textContent = `
            #root {
              width: 60vw;  /* Adjust width based on viewport size */
              height: 60vh; /* Increased height to 60% of viewport height */
            }
          `;
          document.head.appendChild(style);

          // 创建并插入 #root 容器
          const rootDiv = document.createElement("div");
          rootDiv.id = "root";
          container.appendChild(rootDiv);

          // 执行 functionPlot 绘图
          functionPlot({
            target: "#root",
            width: window.innerWidth * 0.6, // Dynamically calculate width
            height: window.innerHeight * 0.6, // Dynamically calculate height (60% of the viewport)
            xAxis: {
              domain: [0, 5],
              label: "x"
            },
            yAxis: {
              domain: [-5, 10],
              label: "y"
            },
            grid: true,
            data: [{
              fn: "x^2 - 5x + 6",
              sampler: "builtIn",
              graphType: "polyline",
              color: "blue"
            }]
          });

          // Optional: Adjust the plot size on window resize
          window.addEventListener("resize", function () {
            functionPlot({
              target: "#root",
              width: window.innerWidth * 0.6,
              height: window.innerHeight * 0.6, // Adjust to 60% height on resize
              xAxis: {
                domain: [0, 5],
                label: "x"
              },
              yAxis: {
                domain: [-5, 10],
                label: "y"
              },
              grid: true,
              data: [{
                fn: "x^2 - 5x + 6",
                sampler: "builtIn",
                graphType: "polyline",
                color: "blue"
              }]
            });
          });
        } else if (currentQuestion + 1 === 6) {
          // 清空容器
          const container = document.getElementById("questions-container2");
          container.innerHTML = "";

          // 添加样式
          const style = document.createElement("style");
          style.textContent = `
            #triangle {
              border: 1px solid #ccc;
              background: white;
              width: 80vw;
              height: 80vh;
            }
          `;
          document.head.appendChild(style);

          // 创建 SVG
          const svgNS = "http://www.w3.org/2000/svg";
          const svg = document.createElementNS(svgNS, "svg");
          svg.setAttribute("id", "triangle");

          // 创建三角形 polygon
          const polygon = document.createElementNS(svgNS, "polygon");
          polygon.setAttribute("id", "tri");
          polygon.setAttribute("points", "0,0 0,0 0,0");
          polygon.setAttribute("fill", "rgba(0,150,255,0.3)");
          polygon.setAttribute("stroke", "blue");
          polygon.setAttribute("stroke-width", "2");
          svg.appendChild(polygon);

          // 创建标签函数
          const createText = (id, textContent) => {
            const text = document.createElementNS(svgNS, "text");
            text.setAttribute("id", id);
            text.setAttribute("x", 0);
            text.setAttribute("y", 0);
            text.setAttribute("font-size", "16");
            text.setAttribute("fill", "#333");
            text.textContent = textContent;
            svg.appendChild(text);
          };

          createText("label-hyp", "10cm");
          createText("label-oppo", "5cm");

          // 插入 SVG 到容器
          container.appendChild(svg);

          // 定义自适应三角形函数
          function adjustTriangle() {
            const width = window.innerWidth * 0.6;
            const height = window.innerHeight * 0.6;

            const baseLength = 0.8 * width;
            const heightRatio = 0.5;

            const oppo = heightRatio * baseLength;
            const adj = baseLength;

            const p1 = {
              x: 50,
              y: height - 50
            };
            const p2 = {
              x: p1.x + adj,
              y: p1.y
            };
            const p3 = {
              x: p1.x,
              y: p1.y - oppo
            };

            gsap.to("#tri", {
              duration: 2,
              attr: {
                points: `${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`
              },
              ease: "power2.out"
            });

            gsap.to("#label-hyp", {
              duration: 2,
              x: (p2.x + p3.x) / 2,
              y: (p2.y + p3.y) / 2 - 10
            });
            gsap.to("#label-oppo", {
              duration: 2,
              x: p1.x - 40,
              y: p1.y - oppo / 2
            });
            gsap.to("#label-adj", {
              duration: 2,
              x: p1.x + adj / 2,
              y: p1.y + 25
            });
          }

          // 初始绘制并监听窗口大小变化
          window.addEventListener("resize", adjustTriangle);
          adjustTriangle();
        }
         else {
          document.getElementById("questions-container2").innerHTML = "";
        };
      };







      renderQuestion();

      const nextButton = document.getElementById('next');
      const nextText = document.getElementById('next-text');
      const loadingSpinner = document.getElementById('loading-spinner');
      nextButton.addEventListener('click', () => {
        const selected = document.querySelector('input[name="answer"]:checked');
        if (selected) {
          userAnswers[currentQuestion] = selected.value;
          if (currentQuestion < questions.length - 1) {
            currentQuestion++;
            renderQuestion();
          } else if (!isSubmitted) {
            isSubmitted = true;
            nextButton.disabled = true;
            nextText.textContent = 'Submitting...';
            loadingSpinner.classList.remove('d-none');
            console.log('Submitting answers:', userAnswers);
            // Get student ID from sessionStorage
            const studentId = sessionStorage.getItem('studentId');
            fetch('/quiz/submit', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                  answers: userAnswers,
                  studentId
                }) // Include studentId
              })
              .then(response => {
                console.log('Response status:', response.status);
                console.log('Response headers:', response.headers.get('Content-Type'));
                if (!response.ok) {
                  return response.json().then(err => {
                    throw new Error(err.error);
                  });
                }
                return response.json().catch(err => {
                  return response.text().then(text => {
                    throw new Error(`Failed to parse JSON: ${err.message}. Raw response: ${text}`);
                  });
                });
              })
              .then(data => {
                console.log('Parsed response data:', data);
                console.log('Quiz successfully submitted to the database');
                console.log('Server-side score:', data.score);
                console.log('Server-side feedback:', data.feedback);
                setTimeout(() => {
                  window.location.href = `/result?score=${data.score}&feedback=${encodeURIComponent(JSON.stringify(data.feedback))}&userAnswers=${encodeURIComponent(JSON.stringify(userAnswers))}`;
                }, 100);
              })
              .catch(error => {
                console.error('Error submitting quiz:', error);
                isSubmitted = false;
                nextButton.disabled = false;
                nextText.textContent = 'Next';
                loadingSpinner.classList.add('d-none');
              });
          }
        } else {
          alert('Please select an answer before proceeding.');
        }
      });

      document.getElementById('backward').addEventListener('click', () => {
        if (currentQuestion > 0) {
          currentQuestion--;
          renderQuestion();
        }
      });

    })
    .catch(error => console.error('Error fetching questions:', error));
});