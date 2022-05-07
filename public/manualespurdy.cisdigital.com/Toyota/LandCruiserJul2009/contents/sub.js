function loadXMLDoc(filename) {
  xhttp=new XMLHttpRequest();
  xhttp.open("GET",filename,false);
  xhttp.send();
  var xmlDoc = xhttp.responseXML;
  var responseString = (new XMLSerializer()).serializeToString(xmlDoc);
  responseString = responseString.replace(/>\s*/g, '>').replace(/\s*</g, '<');
  var parser = new DOMParser();
  return parser.parseFromString(responseString,"text/xml");
}

function GetTitleName() {
  document.write("<TITLE>" + L_GetModelName() + "</TITLE>");
}

function GetModelName() {
  document.write(L_GetModelName());
}

function L_GetModelName() {


  var XmlFile="model.xml"; // �z�[���f�B���N�g���ւ̑��΃p�X
  var HomePath="./"
  var xmldoc = loadXMLDoc(HomePath + XmlFile); // XML�����̓ǂݍ���
  var Root=xmldoc.documentElement; // ���[�g�m�[�h�̎擾
  var sRet ="";
  var Len=Root.childNodes.length; // �q�m�[�h���̎擾
  for(var i=0;i<Len;i++) {
    if (Root.childNodes.item(i).nodeName == "modelname") {
      sRet = Root.childNodes.item(i).textContent;
      break;
    }
  }
  return sRet;
}

function GetModelCodes() {


  var XmlFile="model.xml"; // �z�[���f�B���N�g���ւ̑��΃p�X
  var HomePath="./"
  var xmldoc = loadXMLDoc(HomePath + XmlFile); // XML�����̓ǂݍ���
  var Root=xmldoc.documentElement; // ���[�g�m�[�h�̎擾
  var sRet ="";
  var Len=Root.childNodes.length; // �q�m�[�h���̎擾
  for(var i=0;i<Len;i++) {
    if (Root.childNodes.item(i).nodeName == "modelcode") {
      var oChildNode = Root.childNodes.item(i); //�q�m�[�h�ɃJ�����g��ړ�(menu)

      var ModelLen = oChildNode.childNodes.length;
      for(var j=0;j<ModelLen;j++) {
        if (sRet!="") sRet += "<BR>";
        sRet += oChildNode.childNodes.item(j).textContent;
      }
    }
  }
  document.write(sRet);
}
function GetCopyrightYear() {


  var XmlFile="model.xml"; // �z�[���f�B���N�g���ւ̑��΃p�X
  var HomePath="./"
  var xmldoc = loadXMLDoc(HomePath + XmlFile); // XML�����̓ǂݍ���
  var Root=xmldoc.documentElement; // ���[�g�m�[�h�̎擾
  var sRet ="";
  var Len=Root.childNodes.length; // �q�m�[�h���̎擾
  for(var i=0;i<Len;i++) {
    if (Root.childNodes.item(i).nodeName == "copyrightyear") {
      sRet = Root.childNodes.item(i).textContent;
      break;
    }
  }
  document.write(sRet);
}
