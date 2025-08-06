const closeSign = document.querySelector(".close-sign");
    const cartcontainer = document.querySelector(".cart-container")
    const MRP = document.querySelector(".Pirce span");
    const Grandtotal = document.querySelector(".Grandtotalpricem span")
    const totalitemsdelivered = document.querySelector(".delivery-time-items-span");


    const totalitemsincart = document.querySelector(".noofitems");



    closeSign.addEventListener('click', (e) => {
        e.preventDefault();

        cartcontainer.classList.remove("show")

    });

    document.querySelectorAll(".prdocut-container12").forEach((container) => {
        const scrollRight = container.querySelector(".trending-item-list-1-arrow-right");
        const scrollLeft12 = container.querySelector(".trending-item-list-1-arrow-left");
        const wrapperDiv = container.querySelector(".wrapper-item-list-trending-container");
        const scrollStep = 220;

        scrollRight.addEventListener("click", () => {

            wrapperDiv.scrollBy({

                left: scrollStep,
                behavior: "smooth",
            });

        })
        scrollLeft12.addEventListener("click", () => {
            wrapperDiv.scrollBy({

                left: -scrollStep,
                behavior: "smooth",
            });


        })

        function checkarrow() {
            if (wrapperDiv.scrollLeft <= 0) {
                scrollLeft12.style.display = "none";

            } else {
                scrollLeft12.style.display = "block";
            }
            if (wrapperDiv.scrollLeft + wrapperDiv.clientWidth >= wrapperDiv.scrollWidth) {
                scrollRight.style.display = "none";

            } else {
                scrollRight.style.display = "block";
            }

        }

        wrapperDiv.addEventListener("scroll", checkarrow);
        window.addEventListener("load", checkarrow);




    })



    const reviews = ["\"Best grocery store ever!\" - Lisa", "\"Fresh produce, love it!\" - John", "\"Super fast delivery!\" - Emily"];
    let index = 0;

    function updateReview() {
        document.querySelector('.review-text').textContent = reviews[index];
        index = (index + 1) % reviews.length;
    }

    setInterval(updateReview, 3000);

    const categories = {
        Fruits12: document.getElementById("Fruits"),
        Snack12: document.getElementById("Snack"),

        Vegetables12: document.getElementById("Vegetables"),
        all12: document.getElementById("All")
    };

    const navItems = document.querySelectorAll(".all12,.Snack12,.Fruits12,.Vegetables12");

    const prodcutcontainer = document.querySelectorAll(".products-show-container");


    function displayitemlist(category_cat) {


        prodcutcontainer.forEach(selectedcat => selectedcat.style.display = "none",);



        if (category_cat) {
            category_cat.style.display = "block";


        }

    }


    document.addEventListener('click', (e) => {
        const seleccategory_cat = categories[e.target.classList[0]];

        if (seleccategory_cat) {
            e.preventDefault();

            navItems.forEach(item => {

                item.style.color = "white";

                e.target.style.color = "black";
            });
            displayitemlist(seleccategory_cat);
        }
    })

    let storecartitems = [];
    function rendercart() {
        const cartitemslist = document.querySelector(".container-cars-lists")
        cartitemslist.innerHTML = "";

        storecartitems.forEach((item, index) => {
            const addHTML =
                `  <div class="container-cart-list1">
                <div class="container-cart-list1-image">
                    <img src="${item.image}"
                        alt="">
                </div>
                <div class="container-cart-list1-content">
                    <div class="container-cart-list-name"><span>${item.name}</span></div>
                    <div class="container-cart-list-amount"><span>${item.amount}</span></div>
                    <div class="container-cart-list-dollar">
                        <div class="container-cart-list-dollar-money"><span>$${(item.price * item.quantity).toFixed(2)}</span></div>
                        <div class="container-cart-list-dollar-number">
                            <div
                                class="container-cart-list-dollar-number-minus container-cart-list-dollar-btns">
                                <button>-</button>
                            </div>
                            <div class="container-cart-list-dollar-number-quantity">${item.quantity}</div>
                            <div
                                class="container-cart-list-dollar-number-plus container-cart-list-dollar-btns">
                                <button>+</button>
                            </div>
                        </div>

                    </div>

                </div>
            </div>`;
            cartitemslist.insertAdjacentHTML('beforeend', addHTML);
        });


        quantitychanger();
        updatetotalprice();



    }

    function addtocart(image, name, amount, price) {

        const duplicateitem = storecartitems.find(item => item.name === name);
        if (duplicateitem) {

            duplicateitem.quantity++;

            rendercart();
        }
        else {
            const createitem = {
                image,
                name,
                amount,
                price: parseFloat(price),
                quantity: 1
            };
            storecartitems.push(createitem);
            rendercart();
        }
        updatetotalprice();
    }

    function increase(index) {
        if (storecartitems[index]) {
            storecartitems[index].quantity++;
            rendercart();
        }

    }
    function quantitychanger() {
        document.querySelectorAll(".container-cart-list1").forEach((cartitem, index) => {
            const plusBtn = cartitem.querySelector(".container-cart-list-dollar-number-plus button");
            const minusBtn = cartitem.querySelector(".container-cart-list-dollar-number-minus button");

            plusBtn.addEventListener("click", (e) => {
                e.preventDefault();
                increase(index);
            });

            minusBtn.addEventListener("click", (e) => {
                e.preventDefault();
                changequantity(index, -1);
            });
        });

    }





    function changequantity(index, change) {
        storecartitems[index].quantity += change;
        if (storecartitems[index].quantity <= 0) {
            storecartitems.splice(index, 1);

        }

        rendercart();
    }

    function updatetotalprice() {
        let totalprice = 0;
        let count = 0;
        storecartitems.forEach(item => {

            count = count + item.quantity - 1;
            totalitemsincart.innerText = "Total Item: " + Number(item.quantity);

            totalprice += item.price * item.quantity;
        });

        totalitemsdelivered.innerText = Number(count + storecartitems.length) + " Item";

        totalitemsincart.innerText = "Total Item: " + Number(count + storecartitems.length);

        if (storecartitems.length == 0) {
            MRP.innerText = "₹ " + (0);
            Grandtotal.innerText = "₹ " + (0)

        }
        else {

            MRP.innerText = "₹ " + totalprice;
            Grandtotal.innerText = "₹ " + (totalprice + 100)
        }
    }

    document.querySelectorAll(".top-ullist-li-item-1").forEach((item) => {
        const displaycart = item.querySelector(".buy-now-top-ullist a");
        totalitemsincart.innerText = "Total Item: " + storecartitems.length;
        displaycart.addEventListener("click", (e) => {
            e.preventDefault();

            const itemImage = item.querySelector(".top-ullist-li-item-1-img img");
            const itemname = item.querySelector(".top-ullist-li-item-1-name span");
            const itemamount = item.querySelector(".top-ullist-li-item-1-amount span");

            const itemprice = item.querySelector(".amount-top-ullis span");
            cartcontainer.classList.add("show");
            addtocart(itemImage.src, itemname.innerText, itemamount.innerText, itemprice.innerText)

        })
    })




    rendercart();



    let date12 = new Date("May 31, 2025 10:10:01").getTime();

    function dealtimer() {

        let deadline = new Date().getTime();

        let remaintime = date12 - deadline;

        let days = Math.floor(remaintime / (1000 * 60 * 60 * 24));
        let Hrs = Math.floor((remaintime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        let min = Math.floor((remaintime % (1000 * 60 * 60)) / (1000 * 60));
        let seconds = Math.floor((remaintime % (1000 * 60)) / 1000);

        if (min < 10) {
            document.querySelector(".mindealsofthedaytimer span").innerHTML = '0' + min;
        }
        else {
            document.querySelector(".mindealsofthedaytimer span").innerHTML = min;
        }
        if (days < 1) {
            document.querySelector(".mdaydealsofthedaytimer span").innerHTML = '0' + days;
        }
        else {
            document.querySelector(".mdaydealsofthedaytimer span").innerHTML = days;
        }
        if (Hrs < 1) {
            document.querySelector(".hrdealsofthedaytimer span").innerHTML = '0' + Hrs;
        }
        else {
            document.querySelector(".hrdealsofthedaytimer span").innerHTML = Hrs;
        }
        if (seconds < 10) {
            document.querySelector(".secdealsofthedaytimer span").innerHTML = '0' + seconds;
        }
        else {
            document.querySelector(".secdealsofthedaytimer span").innerHTML = seconds;
        }

        /* document.querySelector(".dealsofthedaytimer").innerHTML = "Time Left: " +
            days + "d " + Hrs + "h " +
            min + "m " + seconds + "s "; */






        if (remaintime < 0) {
            clearInterval(dealtimer);
            document.querySelector(".dealsofthedaytimer")
                .innerHTML = "Deal Over";
        }

    }

    dealtimer();
    var d = setInterval(dealtimer, 1000)
