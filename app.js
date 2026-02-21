let lists = [];

// chiqarish
function treeList(container = document.getElementById("tree")){
  for (let i = 0; i < lists.length; i++) {
    const p = lists[i];

    let div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <button class="clear-btn" onclick="removeItem('${p.phone}')">×</button>
      <div><b>${p.name} ${p.surname}</b></div>
      <div>Tug‘ilgan sana: ${p.birth}</div>
      <div>Manzil: ${p.address}</div>
      <div>Kuni: ${p.dayType}</div>
      <div>Soat: ${p.time}</div>
      <div>Telefon: ${p.phone}</div>
      <div>Jinsi: ${p.gender}</div>
    `;

    container.appendChild(div);
  }
}

// qo‘shish
function addElement(){
  const name = document.getElementById("name").value.trim();
  const surname = document.getElementById("surname").value.trim();
  const birth = document.getElementById("birth").value;
  const address = document.getElementById("address").value.trim();
  const dayType = document.getElementById("dayType").value;
  const time = document.getElementById("time").value;
  const phone = document.getElementById("phone").value.trim();
  const gender = document.getElementById("gender").value;

  if (!name || !phone) {
    alert("Ism va telefon majburiy");
    return;
  }

  lists.push({
    name, surname, birth, address,
    dayType, time, phone, gender
  });

  document.getElementById("tree").style.display = "block";
  document.getElementById("tree").innerHTML = "";
  treeList();
}

// o‘chirish
function removeItem(phone){
  lists = lists.filter(item => item.phone !== phone);

  document.getElementById("tree").innerHTML = "";
  treeList();

  if (lists.length === 0){
    document.getElementById("tree").style.display = "none";
  }
}

// qidiruv
function findMember(){
  const res = document.getElementById("findtext").value.toLowerCase();

  const found = lists.some(
    p => (p.name + " " + p.surname).toLowerCase().includes(res)
  );

  document.getElementById("sresult").innerHTML = found
    ? "Ro‘yxatda mavjud"
    : "Ro‘yxatda mavjud emas";
}
