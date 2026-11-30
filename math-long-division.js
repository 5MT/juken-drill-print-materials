var iNmuberOfQuestions = 3;
var iIndexOfElmOf1stNumber = 0;
var iIndexOfElmOf2ndNumber = 2;
var iDefaultNumberOfDigit = 6;
var iDefaultNumberOfPages = 1;
var lastRenderedSettings = null;
//
//	ロード時
//
function body_OnLoad() {
 document.getElementById("tbx_NumberOfDigit").value = iDefaultNumberOfDigit;
 document.getElementById("tbx_NumberOfPages").value = iDefaultNumberOfPages;

 var inputs = [
   document.getElementById("tbx_NumberOfDigit"),
   document.getElementById("tbx_NumberOfPages")
 ];
 inputs.forEach(input => {
   input.addEventListener("change", populateDrillQandA);
   input.addEventListener("keydown", event => {
     if (event.key === "Enter") {
       event.preventDefault();
       populateDrillQandA();
     }
   });
 });

 populateDrillQandA();
 return;
}

// 紙面作成
//
function populateDrillQandA(){
  var digitInput = document.getElementById("tbx_NumberOfDigit");
  var pageInput = document.getElementById("tbx_NumberOfPages");
  var iNumberOfDigit = Number(digitInput.value);
  var iNumberOfPages = Number(pageInput.value);

  for (var input of [digitInput, pageInput]) {
    input.setCustomValidity("");
    if (!Number.isSafeInteger(Number(input.value)) || Number(input.value) < 1) {
      input.setCustomValidity("1以上の整数を入力してください。");
      input.reportValidity();
      return;
    }
  }

  if (lastRenderedSettings &&
      lastRenderedSettings.digits === iNumberOfDigit &&
      lastRenderedSettings.pages === iNumberOfPages) {
    return;
  }

  var template = document.getElementById("tplSheet");
  var sheetContainer = document.getElementById("mainSheets");
  var sheets = document.createDocumentFragment();

  for (var pageIndex = 0; pageIndex < iNumberOfPages; pageIndex++) {
    var sheet = template.content.firstElementChild.cloneNode(true);
    populateSheet(sheet, iNumberOfDigit);
    sheets.appendChild(sheet);
  }

  sheetContainer.replaceChildren(sheets);
  lastRenderedSettings = {
    digits: iNumberOfDigit,
    pages: iNumberOfPages
  };
}

function populateSheet(sheet, iNumberOfDigit){
  var answers = [];
  var questionElements = sheet.querySelectorAll(".olDivisionQuestions li");

  questionElements.forEach((questionElement, index) => {
    var iNum1 = Math.floor(Math.random()*Math.pow(10,iNumberOfDigit));
    var iNum2 = Math.floor(Math.random()*Math.pow(10,iNumberOfDigit));
    if (iNum2 === 0) {
      iNum2 = 1;
    }

    questionElement.querySelector(".spnQItem").innerText = iNum1 + " ÷ " + iNum2;
    answers.push({
      questionNumber: index + 1,
      answer: (Math.round(iNum1/iNum2*1000)/1000).toFixed(3)
    });
  });

  var answerElements = answers.map(item => {
    var answerElement = document.createElement("span");
    answerElement.className = "AnswerItem";
    answerElement.innerText = "(" + item.questionNumber + ") " + item.answer;
    return answerElement;
  });
  sheet.querySelector(".divAnswers").replaceChildren(...answerElements);
}
