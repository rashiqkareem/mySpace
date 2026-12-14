var projects = [
  {
    name: "Modern Green Villa",
    type: "Residential",
    location: "Kottayam, Kerala",
    images: [
      "https://assets.architecturaldigest.in/photos/60b9cd1829d4e2bc95722134/1:1/w_1080,h_1080,c_limit/Kerala-thought-parallels-architecture-photos.jpg",
      "https://www.stirworld.com/image.php?width=1920&height=1080&image=https://www.stirworld.com/images/article_gallery/the-skew-house-kerala-thought-parallels-stirworld-190928062012.jpg",
      "https://img.staticmb.com/mbcontent/images/crop/uploads/ver2/XIwvQlc61t8ZIpanz4mAnTU5mXTv0JniK84Hi2xDB5DKVg/Kerala-House-Design-with-Reimagined-Nalukettu-pavilion-layouts_600_900.jpg"
    ]
  },

  {
    name: "Luxury Interior",
    type: "Interior Design",
    location: "Kochi, Kerala",
    images: [
      "https://i.pinimg.com/736x/f5/3e/c4/f53ec4775135e67b406355531e249056.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQ4_XSp9ZVlMxL2DnQrQGIFQbslVZ-qV0corm1cOvNmtu8Rw9fUIvWkPM&s=10",
      "https://i.pinimg.com/originals/87/af/f4/87aff44d064232fd25c006e5443d6632.jpg"
    ]
  },

  {
    name: "Nature View House",
    type: "Residential",
    location: "Idukki, Kerala",
    images: [
      "https://thearchitectsdiary.com/wp-content/uploads/2025/04/Home-Garden-Design-01.jpg",
      "https://www.whitetrip.in/uploads/hotelbanner/RwwrEt0v7VcVU8E9rTINT2UNwUQf1wU8UiYO7VNy221113062339.jpg",
      "https://img.jamesedition.com/listing_images/2025/12/22/15/14/02/99235d2d-2787-4f31-bc40-6322776f97b4/je/507x312xc.jpg"
    ]
  }
];


document.getElementById("nav").innerHTML = `
<nav class="navbar navbar-expand-lg fixed-top">
  <div class="container">

    <a class="navbar-brand brand" href="index.html">mySpace</a>

    <button class="navbar-toggler" type="button"
      data-bs-toggle="collapse" data-bs-target="#menu">
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse" id="menu">
      <ul class="navbar-nav ms-auto">

        <li class="nav-item">
          <a class="nav-link" href="index.html">Home</a>
        </li>

        <li class="nav-item">
          <a class="nav-link" href="index.html#projects">Projects</a>
        </li>

        <li class="nav-item">
          <a class="nav-link" href="booking.html">Booking</a>
        </li>

      </ul>
    </div>

  </div>
</nav>
`;

document.getElementById("foot").innerHTML = `
<footer class="py-4 mt-5">
  <div class="container text-center">

    <h4 class="fw-bold">mySpace</h4>

    <p class="mb-2">Architecture & Interior Studio</p>

    <p class="mb-0">
      © 2026 mySpace. All Rights Reserved.
    </p>

  </div>
</footer>
`;


var grid = document.getElementById("grid");

if (grid) {

  for (var i = 0; i < projects.length; i++) {

    grid.innerHTML += `
      <div class="col-md-6 col-lg-4">

        <div class="card pcard h-100">

          <img src="${projects[i].images[0]}" class="card-img-top"
            alt="${projects[i].name}">

          <div class="card-body">

            <h5 class="fw-bold">${projects[i].name}</h5>

            <p class="text-muted mb-3">
              ${projects[i].type} | ${projects[i].location}
            </p>

            <a href="project.html?id=${i}" class="btn btn-green">
              View Project
            </a>

          </div>

        </div>

      </div>
    `;
  }
}



var detail = document.getElementById("detail");

if (detail) {

  var url = new URLSearchParams(window.location.search);
  var id = url.get("id");

  if (id !== null && id >= 0 && id < projects.length) {

    var project = projects[id];

    detail.innerHTML = `
      <div class="col-lg-8">

        <img src="${project.images[0]}" id="main" alt="${project.name}">

        <div class="row g-3 mt-2">

          ${project.images.map(function(image, index) {
            return `
              <div class="col-4">
                <img src="${image}" class="thumb"
                  onclick="changeImage('${image}')"
                  alt="Project image ${index + 1}">
              </div>
            `;
          }).join("")}

        </div>

      </div>

      <div class="col-lg-4">

        <div class="box">

          <h2 class="fw-bold">${project.name}</h2>

          <p class="text-muted">
            ${project.type}
          </p>

          <hr>

          <p>
            <i class="bi bi-geo-alt-fill"></i>
            ${project.location}
          </p>

          <a href="booking.html" class="btn btn-green w-100 mt-3">
            Book a Slot
          </a>

          <a href="index.html#projects" class="btn btn-outline-success w-100 mt-2">
            Back to Projects
          </a>

        </div>

      </div>
    `;

  } else {

    detail.innerHTML = `
      <div class="col-12 text-center py-5">
        <h3>Project not found</h3>
        <a href="index.html" class="btn btn-green mt-3">
          Go Home
        </a>
      </div>
    `;

  }
}



function changeImage(image) {
  document.getElementById("main").src = image;
}


var form = document.getElementById("bookForm");

if (form) {

  var bookingDate = document.getElementById("date");

  var today = new Date().toISOString().split("T")[0];
  bookingDate.min = today;


  form.addEventListener("submit", function(event) {

    event.preventDefault();

    var name = document.getElementById("name").value.trim();
    var phone = document.getElementById("phone").value;
    var date = document.getElementById("date").value;
    var slot = document.getElementById("slot").value;

    if (!/^[0-9]{10}$/.test(phone)) {
      document.getElementById("msg").innerHTML =
        '<p class="text-danger">Enter a valid 10 digit phone number.</p>';
      return;
    }

    var booking = {
      name: name,
      phone: phone,
      date: date,
      slot: slot
    };

  
    var bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    bookings.push(booking);

    localStorage.setItem("bookings", JSON.stringify(bookings));

    document.getElementById("msg").innerHTML =
      '<p class="text-success">Booking confirmed successfully!</p>';

    form.reset();


    showBookings();

  });

}

function showBookings() {

  var list = document.getElementById("mybookings");

  if (list) {

    var bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    list.innerHTML = "";

    if (bookings.length === 0) {

      list.innerHTML = `
        <li class="list-group-item text-muted">
          No bookings yet.
        </li>
      `;

    } else {

      for (var i = 0; i < bookings.length; i++) {

        list.innerHTML += `
          <li class="list-group-item py-3">

            <h6 class="fw-bold">${bookings[i].name}</h6>

            <p class="mb-1">
              <i class="bi bi-telephone"></i>
              ${bookings[i].phone}
            </p>

            <p class="mb-0 text-muted">
              <i class="bi bi-calendar"></i>
              ${bookings[i].date} | ${bookings[i].slot}
            </p>

          </li>
        `;

      }

    }

  }

}

showBookings();
