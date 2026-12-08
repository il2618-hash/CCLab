let brainBubble

//popup items
let bedImg, TVImg, openboxImg, closeboxImg, carImg, phoneImg, computerImg
//apps
let subwaySurf, talkingTom, templeRun, saveCarrot, jetPack, eryDayRun, fruitNinja, ski, phoneScreen
//toys
let doll,fishToy,gameConsole,niuCar,spinTop,sword,yoyo
let spinTopSpeed=0
let yoyoDrop=0
let yoyoActive=0
let swordSwing=false

//yaoyaoCar
let carSong
let carRock = false

//computer Assets
let game4399

let items=[] //homepage items
let toybox

//cartoon videos
let cartoon=[]
let channel=0

//bed assets
let andersonBook
let synth=window.speechSynthesis
let story="从前有一位王子，他想找一位公主结婚，但是她必须是一位真正的公主。他走遍了全世界，想要寻找到一位真正的公主，但不论走到什么地方，总碰到一些障碍。公主倒有的是，但王子无法判断她们究竟是不是真正的公主，因为她们总有一些地方不大对头，结果，他只好回家来，心中很不快活，因为他是多么渴望得到一位真正的公主。有一天晚上，忽然起了一阵可怕的暴风雨，天空在掣电，在打雷，还下着大雨，这真使人有些害怕！这时，有人在敲门，老国王就走过去开门。站在城外的是一位美丽的公主。可是，天啊！经过了风吹雨打之后，她的样子是多么难看啊！水沿着她的头发和衣服向下流，流进鞋尖，又从脚跟流出来。她说她是一个真正的公主。老皇后心想：是的，这点我们马上就可以考查出来。可是，她什么也没说。她走进卧房，把所有的被褥全部搬开，在床榻上放了一粒豌豆于是她取出二十张床垫子，把它们压在豌豆上。随后，她又在这些垫子上放了二十床鸭绒被。这位公主夜里就睡在这些东西上面。早晨大家问她昨晚睡得怎样。啊，一点儿也不舒服！”公主说。”我差不多整夜都没有合上眼！天晓得床下有什么东西？有一粒很硬的东西硌着我，弄的我全身发紫，这真是太可怕了!大家看出来了，她的确是一位真正的公主。因为压在这二十层床垫子和二十床鸭绒被下面的一粒豌豆，她居然还能感得觉出来。除了真正的公主以外，任何人都不会有这么稚嫩的皮肤的。因此，那位王子就选她做妻子了，因为他知道他得到了一位真正的公主。这粒豌豆因此也送进了博物馆。如果没有人把它拿走的话，人们现在还可以在那儿看到它呢。"

let popUpIndex
let popUpOpen= false

let closeX=35, closeY=35, closeR=40 //position for close button

async function setup(){
  //adds custom canva to allow change cursor
  let cvs= createCanvas(1000, 600);
  cvs.class("changeCursor") 

  brainBubble=await loadImage("assets/brainBubble.png")

  //load images from assets
  bedImg= await loadImage("assets/carbed.png")
  TVImg= await loadImage("assets/TV.png")
  openboxImg= await loadImage("assets/toyboxopen.png")
  closeboxImg= await loadImage("assets/toyboxclosed.png")
  carImg= await loadImage("assets/yaoyaocar.png")
  phoneImg= await loadImage("assets/phone.png")
  computerImg= await loadImage("assets/computer.png")

  //phone games
  jewel= await loadImage("assets/Phone/jewel.png")
  talkingTom= await loadImage("assets/Phone/talkingTom.png")
  templeRun= await loadImage("assets/Phone/templeRun.png")
  saveCarrot= await loadImage("assets/Phone/saveCarrot.png")
  jetPack= await loadImage("assets/Phone/jetPack.png")
  eryDayRun= await loadImage("assets/Phone/eryDayRun.png")
  fruitNinja= await loadImage("assets/Phone/fruitNinja.png")
  ski= await loadImage("assets/Phone/ski.png")
  phoneScreen= await loadImage("assets/Phone/phoneScreen.png")

  //computer games
  game4399 =createVideo("assets/Computer/4399.mp4")
  game4399.hide()

  //toys
  doll= await loadImage("assets/Toys/doll.png")
  fishToy= await loadImage("assets/Toys/fishing.png")
  gameConsole= await loadImage("assets/Toys/gameC.png")
  niuCar= await loadImage("assets/Toys/niuCar.png")
  spinTop= await loadImage("assets/Toys/spinTop.png")
  sword= await loadImage("assets/Toys/sword.png")
  yoyo= await loadImage("assets/Toys/youyouBall.png")

  //bedtime book
  andersonBook= await loadImage("assets/anderson.png")

  // Separate list to open/close box when mouse hover
  toybox= new Item(closeboxImg, 285, 370, 130, 130) //item index 0
  items.push(toybox);

  // Push items to items list
  items.push(new Item(TVImg, 160, 215, 100, 180)) //item index 1
  items.push(new Item(phoneImg,500,220,55,48)) //item index 2
  items.push(new Item(computerImg,620,110,140,120)) //item index 3
  items.push(new Item(bedImg, 500, 280, 350, 255)) //item index 4
  items.push(new Item(carImg, 280, 120, 135, 150)) //item index 5

  //tvChannels Cartoon Video
  let 喜洋洋 =createVideo("assets/Videos/喜洋洋.mp4")
  喜洋洋.hide()
  cartoon.push(喜洋洋)

  let 开心超人 =createVideo("assets/Videos/开心超人.mp4")
  开心超人.hide()
  cartoon.push(开心超人)

  let 弹珠传说 =createVideo("assets/Videos/弹珠传说.mp4")
  弹珠传说.hide()
  cartoon.push(弹珠传说)

  let 恐龙宝贝 =createVideo("assets/Videos/恐龙宝贝.mp4")
  恐龙宝贝.hide()
  cartoon.push(恐龙宝贝)

  let 电击小子 =createVideo("assets/Videos/电击小子.mp4")
  电击小子.hide()
  cartoon.push(电击小子)

  let 超兽武装 =createVideo("assets/Videos/超兽武装.mp4")
  超兽武装.hide()
  cartoon.push(超兽武装)

  let 铁甲威虫 =createVideo("assets/Videos/铁甲威虫.mp4")
  铁甲威虫.hide()
  cartoon.push(铁甲威虫)

  let 铠甲勇士 =createVideo("assets/Videos/铠甲勇士.mp4")
  铠甲勇士.hide()
  cartoon.push(铠甲勇士)

  carSong=createAudio("assets/Sounds/carSong.mp3")
  carSong.hide()
}

function draw(){
  background(252, 240, 190);
  image(brainBubble,-80,-80,1200,1000)

  //Mouse hover to open/close box (when no pop up)
  if (toybox.isHovered() && !popUpOpen){
    toybox.img=openboxImg
  } else {
    toybox.img=closeboxImg
  }

  //item original size when not hovered
  let hovering = false
  for (let item of items){
    item.display()
    if (item.isHovered()){
      hovering = true
    }
  }

  if (popUpOpen){
    console.log('pop up open')
    if (popUpIndex==0){
      popupToyBox()
    } else if (popUpIndex==1){
      popupTV()
    } else if(popUpIndex==2){
      popupPhone()
    } else if(popUpIndex==3){
      popupComputer()
    } else if (popUpIndex==4){
      popupBed()
    } else if(popUpIndex==5){
      popupCar()
    }

    cursor(isOverClsBtn()? HAND : ARROW)
  } else {
    cursor(hovering ? HAND : ARROW)
  }
}

function isHovered(){
  if (toybox.isHovered()){
    toybox.img= (toybox.img === closeboxImg) ? openboxImg : closeboxImg
  }
}

function readStory(){
  synth.cancel()
  let voice=new SpeechSynthesisUtterance(story)
  console.log(voice)
  voice.lang="zh-CN"
  voice.volume=1
  voice.rate=0.8
  synth.speak(voice)
}

//Pop up window by Huiyi
function mousePressed(){
  //if pop up is open
  if (popUpOpen==true){
    if(isOverClsBtn()){  //if mouse is over the close button
      console.log('close button');
      popUpOpen = false; //turn popUpOpen to false;
      if (popUpIndex==0){
        spinTopSpeed=0
        yoyoActive=false
        yoyoDrop=0
        swordSwing=0
      } else if (popUpIndex==1){
        cartoon[channel].pause() //when popup closes, cartoon pauses
      } else if (popUpIndex==3){
        game4399.pause() //when popup closes, game closes
        game4399.time(0)
      } else if (popUpIndex==4){
        window.speechSynthesis.cancel()
      }else if (popUpIndex==5){
        carRock= false
        carSong.pause()
        carSong.time(0)
      }
    } else if (popUpIndex==0){
      if (dist(mouseX,mouseY,835,255)<60){
          spinTopSpeed=0.3
        }
        if (dist(mouseX,mouseY,608,158)<65 && !yoyoActive){
          yoyoActive=true
          yoyoDrop=0
        }
        if (dist(mouseX,mouseY,450,200)<120 && swordSwing<=0){
          swordSwing=PI
        }
    } else if (popUpIndex==1){
      cartoon[channel].pause()
      channel=(channel+1)%cartoon.length
      cartoon[channel].volume(1)
      cartoon[channel].loop()
    } else if (popUpIndex==4){
      if (abs(mouseX-width/2)<250 && abs(mouseY-height/2)<220){
        readStory(story)
      }
    } else if (popUpIndex==5){ //when car popup is open
      carRock=!carRock
      if (carRock){
        carSong.volume(1)
        carSong.loop()
      } else {
      carSong.pause()
     }
    }
  }
  //If pop up window is not open, assign an value to popUpIndex and set popUpOpen to true
  else {
    for (let i = 0; i < items.length; i++){
      if (items[i].isHovered()){
      popUpIndex = i
      console.log(popUpIndex)
      popUpOpen=true;

      //play channel when open TV
      if (i==1){
        cartoon[channel].volume(1)
        cartoon[channel].loop()
        } else if (i==3){
          game4399.loop() //play video when open computer
        }
      } 
    }
  }
}

function isOverClsBtn(){
  if (dist(mouseX,mouseY,closeX,closeY)<closeR){
    return true;
  }
  else{
    return false;
  }
}

function drawPopupWindow() {
  push();
  noStroke();
  fill(0, 150);
  rect(0, 0, width, height);
  fill(255);
  stroke(80);
  strokeWeight(3);
  rect(0, 0, 1000, 600, 20);

  // Draw close button
  fill(0);
  textAlign(CENTER, CENTER);
  textSize(24);
  text("X", closeX, closeY);
  pop();
}

function popupTV(){
  drawPopupWindow()
  push()
  imageMode(CENTER)
  //tv box
  fill(65,55,50)
  stroke(40)
  strokeWeight(3)
  rect(50,25,900,550,24)

  image(cartoon[channel],width/2,height/2,850,500)
  pop()
}

function popupToyBox(){
  drawPopupWindow()
  push()
  imageMode(CENTER)
  image(doll,105,180,160,240)
  image(fishToy,210,480,150,150)
  image(gameConsole,430,460,150,150)
  image(niuCar,780,480,270,200)
  

  //make sword swing
  push()
  translate(430,210)
  if (swordSwing>0){
    rotate(-sin(swordSwing)*0.9)
    swordSwing-=0.18
  }
  image(sword,0,0,300,300)
  pop()

  //make spin top spin
  push()
  translate(835,255)
  rotate(frameCount*spinTopSpeed)
  image(spinTop,0,0,110,110)
  spinTopSpeed*=0.8
  if (spinTopSpeed<0.002){
    spinTopSpeed=0}
  pop()

  if (yoyoActive){
    yoyoDrop+=0.05
    if (yoyoDrop>=PI){
      yoyoDrop=0
      yoyoActive=false
    }
  }

  //make yoyo drop
  let currentY =150+sin(yoyoDrop)*180
  stroke(180)
  strokeWeight(2)
  line(615,150,615,currentY)
  image(yoyo,615,currentY,115,115)

  pop()
}

function popupPhone(){
  drawPopupWindow()
  push()
  imageMode(CENTER)
  image(phoneScreen,width/2,height/2,750,630)
  image(jewel,300,140,80,80)
  image(talkingTom,410,140,80,80)
  image(templeRun,520,140,100,100)
  image(saveCarrot,630,140,80,80)
  image(jetPack,300,265,80,80)
  image(eryDayRun,410,265,80,80)
  image(fruitNinja,520,265,80,80)
  image(ski,630,265,80,80)

  //app names
  fill(255)
  text("宝石迷阵",277,195)
  text("Talking Tom",380,195)
  text("Temple Run",492,195)
  text("保卫萝卜",607,195)
  text("Jetpack Joyride",258,320)
  text("天天酷跑",385,320)
  text("Fruit Ninja",495,320)
  text("滑雪大冒险",600,320)
  pop()
}

function popupComputer(){
  drawPopupWindow()
  push()
  imageMode(CENTER)
  //computer
  fill(225)
  stroke(40)
  strokeWeight(20)
  rect(75,50,850,500,20)

  image(game4399,width/2,height/2,800,450)
  pop()
}

function popupBed(){
  drawPopupWindow()
  push()
  fill(39,68,129)
  imageMode(CENTER)
  image(andersonBook,width/2,height/2,800,500)
  pop()
}

function popupCar(){
  drawPopupWindow()
  push()
  translate(width/2,height/2) //ai rocking

  if (carRock){
    rotate(sin(frameCount*0.1)*0.12)
  }

  imageMode(CENTER)
  image(carImg,0,0,460,480)
  pop()
}


class Item{
  constructor(img, x, y, w, h){
    this.img=img
    this.x=x
    this.y=y
    this.w=w
    this.h=h
  }

  //check if mouse hover over item
  isHovered(){
    return (
      mouseX > this.x && mouseX < this.x + this.w && mouseY > this.y && mouseY < this.y + this.h
    )
  }

  //if mouse hover over item, item scale scale bigger
  display(){
    push()
    translate(this.x+this.w/2, this.y+this.h/2)
    if (this.isHovered()){
      scale(1.1)
    }

    imageMode(CENTER)
    image(this.img,0,0, this.w, this.h)
    pop()
  }
}