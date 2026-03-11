
$(document).ready(function() {
    $(window).trigger('scroll'); // trigger fade-in immediately if already visible
});

$(document).ready(function() {
    const $audio = $('#audio');
    const $playBtn = $('#playBtn');
    const $vinyl = $('#vinyl');

    // Function to update button & vinyl based on play state
    function updateButtonState() {
        if (!$audio.prop('paused')) {
            $playBtn.text('❚❚'); // pause icon
            $vinyl.addClass('spin');
        } else {
            $playBtn.text('▶');   // play icon
            $vinyl.removeClass('spin');
        }
    }

    // Try autoplay on page load
    $audio.trigger('play').promise().done(updateButtonState).fail(updateButtonState);

    // Toggle play/pause on button click
    $playBtn.on('click', function() {
        if ($audio.prop('paused')) {
            $audio.trigger('play');
            $vinyl.addClass('spin');
            $playBtn.text('❚❚');
        } else {
            $audio.trigger('pause');
            $vinyl.removeClass('spin');
            $playBtn.text('▶');
        }
    });

    // Optional: update button if user pauses audio manually
    $audio.on('pause play', function() {
        updateButtonState();
    });
});


$(document).ready(function() {
    function checkFadeIn() {
        $('.message-container').each(function() {
            const $this = $(this);
            const elementTop = $this.offset().top;
            const windowBottom = $(window).scrollTop() + $(window).height();

            if (windowBottom > elementTop + 50) { 
                $this.addClass('fade-in');
            }
        });
    }

    checkFadeIn(); // initial check
    $(window).on('scroll', checkFadeIn); // on scroll
});

$(document).ready(function(){
    // Delay in milliseconds
    setTimeout(function(){
        $('.photo-frames .frame').each(function(){
            $(this).addClass('fade-in');
        });
    }, 2000); // 2 seconds after page load
});

// Months config
const months = [
  { folder: "January", title: "January 2025", message: "Kani nga time ta ga sugod og ka char2, ibog2 nga way label hahaha.<br><br> Laag kintahay then first pic nako nimo uban adto sa ayala mall uban imong manghod then pa picture ka haha, halata naman ka sauna gyud.<br><br> Grabi na nato laagana ani with karaoke payan first time yan lahat with my admirer." },
  { folder: "february", title: "February 2025", message: "Sugod sa february ga cinema dayun ta haha mga gastador kaayo ba then hadlok kaayo ka kay horror diay to nga peter pan atong gi tan-aw hahaha.<br><br>Palit sad tag couple tshirt ani sa wave to earth kay mao maning addict kaayo nato nga band then with couple bracelet payan .<br><br>First time nako sad mag chowking timema tas ikaw ang kauban sanaol .<br><br> Pinaka tago gyud ni nato nga laag ang TOPS wa managhid mo laag adto kay ganahan kaayo ta mo adto." },
  { folder: "march", title: "March 2025", message: "Pinaka sad og same time lipay nga month gisugot nako nimo this time but mo hawa nasad kos litecloud and first time ni nako hatag nimo og buwak nga gagmay.<br><br> Mao sad ni nga time nga gipa ila2 tika sa akong mga migo sa cafe namo." },
  { folder: "april", title: "April 2025", message: "Mao ni nga time unemployed month nakog sugod. Ni adto tag World Of Fun to sa ayala malls? then subscribe tag card sa bibo kay ganahan kaayo ta manganta haha.<br><br> First time sab nimo ni mag celebrate og birthday adto tas SM seaside ani with gift nako nimo nga dress and angayan kaayo ka ni samot og ka gwapa." },
  { folder: "may", title: "May 2025", message: "No comment kay medyo na purga tas laag ani but first time ata nako ni uli kauban ka then flower na daises." },
  { folder: "june", title: "June 2025", message: "FIrst time nimo kauban with family gathering sa family nako then happy kaayo ka this time kay ga tabi mo mama. Then pinaka nice sad ni nato nga photobooth ay dili malimtan." },
  { folder: "july", title: "July 2025", message: "No comment nasab kay busy ta both ani then panagsa rata magkita ani." },
  { folder: "august", title: "August 2025", message: "Happy kaayo ko this time kay na enrolled nagyud ka finally sa CTU. <br><br> PInaka nice sad ni nga month kay naka attend tag free concert sa December Avenue like legit." },
  { folder: "september", title: "September 2025", message: "Suko kaayo ka ani kay dugay kaayo ko ni chat gikan serve sa catering then gi suprise tika gabie na kaayo sa parian na bh nimo then nanguli sad ta sa inyo ani nga time kay fiesta sa danao to no?" },
  { folder: "october", title: "October 2025", message: "First time ko maka eyeglasses ani then ga sale tong eo then random kaayo kay mag lukat kog driver license then needed clear og eyes haha. Then this time trabaho nasad kog Print Qulity Seasonal." },
  { folder: "november", title: "November 2025", message: "Sad kaayo ni nga time kay guba kaayong balay ani then na busy sad ta ani kay perting dakoa gyud damage sa bagyong tino ay pero gi ubanan gyud ko nimo ani nga time sa hotel with mama para celebrate sakong birthday." },
  { folder: "december", title: "December 2025", message: "Nice kaayong december daghan kaayo tag laag, gifts and lingaw this time samot nas night market kay kadaghan ka na budol haha." },
  { folder: "january-2026", title: "January 2026", message: "New year with you kaayo ang theme ani then goul kaayo ka kay na wala ang eyeglasses nako nga gihatag sa imo then first nako laag og dagkot sa imong family and happy kaayo ko ani." },
  { folder: "february-2026", title: "February 2026", message: "Simple lang ni nga month celebrate lang muna sa monthsary kay busy man sad ta ani." },
  { folder: "march-2026", title: "March 2026", message: "Karon nga month is daghan nahitabo jogging sa cclex then hapit naka kuyapi kay tungod sa kainit ngano bitaw pero love2 parin yan haha then mao sad time ni balhin nakag bh kay daghan og okok sa junkera nga bh. We celebrated our anniversary sa unli wings sa lahug with anniversary cake, and happy kaayo ta ani pag celebrate :D" }
];

// Default message (you can customize each month later)
const defaultMessage = `
  Happy 1st Anniversary!<br><br>
  It has been a long journey for us, and I’m grateful that we stayed
  together despite everything we went through. The path wasn’t
  always easy, but it helped us grow and understand what love truly
  means.<br><br>
`;

// Generate HTML for all months
const container = document.getElementById("all-months");

months.forEach((month, index) => {
  // alternating layout
  const isLeftMessage = index % 2 === 0;

  const section = document.createElement("section");
  section.className = "message-section";

  section.innerHTML = `
  <div class="container h-100 d-flex align-items-center">
    <div class="row w-100 align-items-center">

      <div class="col-md-6 d-flex flex-column justify-content-center text-center text-md-start">
        <h2 class="message-title">${month.title}</h2>
        <p class="message-text">${month.message}</p>
      </div>

      <div class="col-md-6">
        <div id="carousel-${month.folder}" class="carousel slide" data-bs-ride="carousel">
          <div class="carousel-inner"></div>

          <button class="carousel-control-prev" type="button" data-bs-target="#carousel-${month.folder}" data-bs-slide="prev">
            <span class="carousel-control-prev-icon"></span>
          </button>

          <button class="carousel-control-next" type="button" data-bs-target="#carousel-${month.folder}" data-bs-slide="next">
            <span class="carousel-control-next-icon"></span>
          </button>
        </div>
      </div>

    </div>
  </div>
  `;

  // If alternating: swap message & carousel
  if (!isLeftMessage) {
    const row = section.querySelector(".row");
    const cols = Array.from(row.children);
    row.innerHTML = "";
    row.appendChild(cols[1]);
    row.appendChild(cols[0]);
  }

  container.appendChild(section);
});

// Now fill each carousel with images
const galleries = {
  "January": [
    "1773147027726.jpg",
    "1773147027754.jpg",
    "1773147027766.jpeg",
    "1773147027779.jpeg",
    "1773147027794.jpeg"
  ],

  "february": [
    "1773147027493.jpeg",
    "1773147027600.jpeg",
    "1773147027613.jpeg",
    "1773147027627.jpeg",
    "1773147027640.jpeg",
    "1773147027654.jpeg",
    "1773147027668.jpeg",
    "1773147027682.jpeg",
    "1773147027696.jpeg",
    "1773147027711.jpg",
    "1773147027726.jpg",
    "1773147027740.jpeg"
  ],

  "march": [
    "1773147027390.jpeg",
    "1773147027404.jpeg",
    "1773147027418.jpeg",
    "1773147027432.jpeg",
    "1773147027445.jpeg",
    "1773147027459.jpeg",
    "1773147027476.jpeg",
    "1773147027493.jpeg",
    "1773147027509.jpeg",
    "1773147027525.jpeg",
    "1773147027538.jpeg",
    "1773147027551.jpeg",
    "1773147027567.jpeg",
    "1773147027586.jpeg",
    "1773243511883.jpg"
  ],

  "april": [
    "1773147027308.jpeg",
    "1773147027322.jpeg",
    "1773147027336.jpeg",
    "1773147027350.jpeg",
    "1773147027363.jpeg",
    "1773147027377.jpeg"
  ],

  "may": [
    "1773147027147.jpeg",
    "1773147027162.jpeg",
    "1773147027174.jpeg",
    "1773147027189.jpeg",
    "1773147027203.jpeg",
    "1773147027220.jpeg",
    "1773147027236.jpeg",
    "1773147027251.jpeg",
    "1773147027264.jpeg",
    "1773147027277.jpeg",
    "1773147027292.jpeg"
  ],

  "june": [
    "1773147027054.jpeg",
    "1773147027066.jpeg",
    "1773147027080.jpeg",
    "1773147027095.jpeg",
    "1773147027108.jpeg",
    "1773147027122.jpeg",
    "1773147027135.jpeg"
  ],

  "july": [
    "1773147027014.jpeg",
    "1773147027024.jpeg",
    "1773147027033.jpeg",
    "1773147027043.jpeg"
  ],

  "august": [
    "1773147026978.jpeg",
    "1773147026990.jpeg",
    "1773147027004.jpeg"
  ],

  "september": [
    "1773151149667.jpeg",
    "1773151149677.jpeg",
    "1773151149691.jpeg",
    "1773151149705.jpeg",
    "1773151149720.jpeg",
    "1773151149734.jpeg"
  ],

  "october": [
    "1773147026876.jpeg",
    "1773147026894.jpeg",
    "1773147026910.jpeg",
    "1773147026924.jpeg",
    "1773147026934.jpeg",
    "1773147026946.jpeg",
    "1773147026958.jpeg",
    "1773147026968.jpeg"
  ],

  "november": [
    "1773147026863.jpeg"
  ],

  "december": [
    "1773147026743.jpeg",
    "1773147026759.jpeg",
    "1773147026790.jpeg",
    "1773147026807.jpeg",
    "1773147026819.jpeg",
    "1773147026837.jpeg",
    "1773147026850.jpeg"
  ],

  "january-2026": [
    "1773147026663.jpeg",
    "1773147026681.jpeg",
    "1773147026699.jpeg",
    "1773147026714.jpeg",
    "1773147026728.jpeg"
  ],

  "february-2026": [
    "1773156488526.jpeg",
    "1773156488548.jpeg",
    "1773243611137.jpeg",
    "1773243611153.jpeg",
    "1773243611167.jpeg",
    "1773243611183.jpeg",
    "1773243611197.jpeg"
  ],

  "march-2026": [
    "1773147026637.jpeg",
    "1773147026648.jpeg",
    "1773242593570.jpeg",
    "1773242593584.jpeg",
    "1773242593603.jpeg",
    "1773242593616.jpeg",
    "1773242593634.jpeg",
    "1773242593654.jpeg"
  ]
};

document.querySelectorAll(".carousel-inner").forEach(carousel => {
  const folder = carousel.parentElement.id.replace("carousel-", "");
  const images = galleries[folder];
  if (!images) return;

  images.forEach((img, i) => {
    const slide = document.createElement("div");
    slide.className = "carousel-item";
    if (i === 0) slide.classList.add("active");
    slide.innerHTML = `<img src="images/${folder}/${img}" class="d-block w-100 frame">`;
    carousel.appendChild(slide);
  });
});