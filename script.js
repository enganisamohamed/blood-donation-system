
let donors = JSON.parse(localStorage.getItem("donors")) || [];
let requests = JSON.parse(localStorage.getItem("requests")) || [];
function save(){

    localStorage.setItem(
        "donors",
        JSON.stringify(donors)
    );

    localStorage.setItem(
        "requests",
        JSON.stringify(requests)
    );
}

const donorName = document.getElementById("donorName");

const donorCity = document.getElementById("donorCity");

const donorBlood = document.getElementById("donorBlood");

const reqName = document.getElementById("reqName");

const reqCity = document.getElementById("reqCity");

const reqBlood = document.getElementById("reqBlood");

const donorsList = document.getElementById("donors");

const requestsList = document.getElementById("requests");

document.getElementById("addDonorBtn")

.addEventListener("click",()=>{

    if(
        !donorName.value ||
        !donorCity.value
    ){

        alert("Please fill all donor fields!");
        return;

    }

    donors.push({

        id:Date.now(),

        name:donorName.value,
        city:donorCity.value,
        blood:donorBlood.value

    });

    donorName.value="";
    donorCity.value="";

    save();
    display();

});


document .getElementById("addRequestBtn")

.addEventListener("click",()=>{

    if(
        !reqName.value ||
        !reqCity.value
    ){

        alert("Please fill all request fields!");
        return;

    }

    requests.push({

        id:Date.now(),

        name:reqName.value,
        city:reqCity.value,
        blood:reqBlood.value

    });

    reqName.value="";
    reqCity.value="";

    save();
    display();

});

function display(){

    donorsList.innerHTML="";
    requestsList.innerHTML="";

    requests.forEach(r=>{

        let li =
        document.createElement("li");

        li.innerHTML = `

        <div class="info">

            <span class="name">
                ${r.name}
            </span>

            <span class="city">
                📍 ${r.city}
            </span>

            <span class="blood">
                ${r.blood}
            </span>

        </div>

        <div class="actions">

            <button
            class="deleteBtn"
            onclick="deleteRequest(${r.id})">

            <i class="fa-solid fa-trash"></i>

            </button>

        </div>

        `;

        requestsList.appendChild(li);

    });

    donors.forEach(d=>{

        let li =
        document.createElement("li");

        let match =
        requests.some(
            r=>r.blood === d.blood
        );

        if(match){

            li.classList.add("match");

        }

        li.innerHTML = `

        <div class="info">

            <span class="name">
                ${d.name}
            </span>

            <span class="city">
                📍 ${d.city}
            </span>

            <span class="blood">
                ${d.blood}
            </span>

        </div>

        <div class="actions">

            <button
            class="deleteBtn"
            onclick="deleteDonor(${d.id})">

            <i class="fa-solid fa-trash"></i>

            </button>

        </div>

        `;

        donorsList.appendChild(li);

    });

}
function deleteDonor(id){

    donors =
    donors.filter(
        d=>d.id !== id
    );

    save();
    display();

}
function deleteRequest(id){

    requests =
    requests.filter(
        r=>r.id !== id
    );

    save();
    display();

}
display();