<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { ChapterKey, HomeChapter } from "#lib/components/home/home-content.js";

  /**
   * Hand-drawn "map of this site": an invented archipelago where every island
   * is a chapter. Islands are real links (with spoken names); everything else
   * (water, route, compass, scale bar) is decoration.
   */
  type SiteMapArchipelagoProps = {
    compName?: string;
    className?: string;
    chapters: HomeChapter[];
  };

  const { compName = "SiteMapArchipelago", className, chapters }: SiteMapArchipelagoProps = $props();

  type IslandShape = {
    coast: string;
    contour: string;
    /** Label anchor: centre of the chapter name baseline. */
    label: [number, number];
  };

  /* Coastlines are generated once (seeded wobble around an ellipse) and frozen here. */
  const islands: Record<ChapterKey, IslandShape> = {
    work: {
      coast:
        "M323.7 161.3C327 169.2 327.5 180 321.7 187.8C316 195.6 298.7 202 289.1 208.1C279.5 214.3 273.1 220 264.3 224.7C255.5 229.3 245.2 231.3 236.3 236C227.4 240.7 220.9 248.2 211 252.8C201.1 257.4 187.8 263.7 176.9 263.6C166.1 263.5 155.1 256.3 145.9 252.4C136.6 248.4 130.7 243.1 121.6 239.7C112.4 236.3 97.8 236.8 90.9 232.1C84.1 227.4 82.1 218.6 80.4 211.7C78.8 204.8 83.4 197.6 80.8 190.6C78.2 183.5 67.5 177.2 64.9 169.4C62.4 161.5 62.1 151.7 65.7 143.5C69.2 135.2 77 126.2 86.1 119.9C95.3 113.5 108.2 107.2 120.6 105.3C133.1 103.4 149.1 106.3 160.8 108.4C172.5 110.4 181.2 116.3 190.7 117.5C200.2 118.8 208.4 115.8 217.7 115.8C227 115.9 237.7 115.9 246.6 118.1C255.5 120.2 261.8 124.8 271 128.5C280.3 132.2 293.5 134.8 302.2 140.2C311 145.7 320.5 153.3 323.7 161.3Z",
      contour:
        "M356.9 157.3C360.6 166.9 356.6 180.1 349.5 189.8C342.4 199.5 325.9 208 314.5 215.5C303.1 222.9 292.3 229 281.1 234.5C270 240.1 258.4 243.1 247.6 248.7C236.8 254.4 228.4 263 216.4 268.3C204.3 273.7 188.5 280.6 175.3 280.7C162.1 280.8 148.7 273.1 137.3 268.7C125.8 264.2 117.7 258.4 106.8 254.1C95.9 249.8 80.2 248.8 72.1 242.9C64 237 60.7 227.1 58.2 218.9C55.6 210.6 59.7 202 56.8 193.5C53.9 184.9 43.7 177.3 40.7 167.6C37.7 158 34.9 145.9 38.5 135.6C42.1 125.3 51.2 113.8 62.3 105.9C73.5 97.9 89.8 90.2 105.2 87.9C120.7 85.5 140.6 89.4 155.1 91.9C169.6 94.5 180.4 101.7 192.1 103.2C203.8 104.8 213.9 101.2 225.3 101.4C236.8 101.5 250.1 101.5 260.8 104.2C271.5 107 278.5 113.2 289.6 117.9C300.7 122.5 316.2 125.5 327.4 132.1C338.7 138.7 353.2 147.7 356.9 157.3Z",
      label: [218, 192]
    },
    blog: {
      coast:
        "M562.3 183.2C564 190.3 566.5 200.5 561 204.5C555.4 208.4 538.8 206.8 528.9 206.9C518.9 207 509.9 206 501.5 205.1C493.1 204.2 485.8 202.6 478.4 201.7C471 200.8 464.5 200.6 457.2 199.6C449.9 198.5 442.6 197.3 434.5 195.4C426.5 193.5 417.7 191.5 409 188.2C400.3 184.8 390 180.7 382.4 175.4C374.8 170.1 366.7 162.9 363.3 156.4C359.9 149.9 361.1 142.4 362.2 136.2C363.2 130.1 366.1 124.3 369.8 119.4C373.5 114.6 377.5 109.5 384.1 107.1C390.7 104.7 402.1 106.2 409.2 105C416.2 103.9 420.7 102.9 426.3 100.2C431.9 97.5 435.7 91.4 442.7 89C449.6 86.6 459.6 84.6 468.1 86C476.7 87.4 486.5 92.6 493.9 97.2C501.3 101.8 507.3 108.2 512.6 113.6C517.8 119 521.4 124.5 525.4 129.8C529.3 135 532.2 139.8 536.4 145.2C540.6 150.6 546.4 155.9 550.7 162.2C555 168.6 560.6 176.2 562.3 183.2Z",
      contour:
        "M586.3 191.2C588.2 199.6 588 210.6 581.2 215.6C574.3 220.5 557 220.5 545.1 220.7C533.2 220.9 520.3 218 509.8 216.7C499.3 215.5 490.9 214.2 482 213C473.1 211.9 465.1 211.2 456.3 209.7C447.5 208.3 439 206.4 429.2 204.2C419.4 202 408.2 200.4 397.4 196.5C386.5 192.7 373.1 187.7 364.1 181.3C355.1 174.8 347.2 165.7 343.3 157.7C339.4 149.7 339.9 140.8 340.8 133.3C341.7 125.7 344.1 118.3 348.7 112.5C353.3 106.7 360.4 101.5 368.4 98.5C376.5 95.6 388.8 96.5 397 94.7C405.1 92.9 410.6 91.2 417.4 87.8C424.2 84.4 429.3 77 438 74.2C446.7 71.4 459 69.3 469.6 71.1C480.1 72.9 492.2 79.3 501.3 85C510.5 90.7 517.8 98.5 524.3 105.2C530.7 111.9 535.3 118.6 540 125.1C544.7 131.6 547.5 137.5 552.5 144.1C557.4 150.7 564.1 157 569.8 164.9C575.4 172.7 584.4 182.7 586.3 191.2Z",
      label: [482, 168]
    },
    photos: {
      coast:
        "M584 363.3C585.2 371.3 578.1 382.1 572.5 390C567 397.9 556.4 403.9 550.7 410.8C545.1 417.7 543.7 424.8 538.7 431.6C533.7 438.4 528.1 446 520.5 451.6C513 457.1 503.1 462.3 493.5 465C483.9 467.6 472.6 468.1 462.9 467.7C453.3 467.3 444.5 463.9 435.4 462.3C426.2 460.7 416.8 460.6 408.2 458.1C399.7 455.6 389.7 452.7 383.9 447.6C378 442.5 377.6 433.9 373.2 427.5C368.8 421.1 361.8 416.1 357.4 409.2C353 402.3 348.5 394.4 346.8 385.9C345.2 377.5 343.7 367 347.4 358.5C351.1 350.1 358.8 339.9 369 335.2C379.3 330.5 397.9 332.2 409.1 330.5C420.3 328.8 427.6 327.3 436.2 325C444.9 322.7 452.8 317.6 461.2 316.6C469.6 315.7 477.4 319.2 486.6 319.4C495.8 319.5 506.8 316.1 516.2 317.3C525.6 318.4 534.7 322.2 542.9 326.3C551.1 330.4 558.6 335.9 565.4 342.1C572.3 348.2 582.8 355.3 584 363.3Z",
      contour:
        "M613.2 357.4C614.3 367.3 604.7 380.8 597.3 390.4C589.9 400.1 575.8 407.1 568.6 415.4C561.4 423.7 560.1 432.1 554.1 440.3C548 448.5 541.2 457.4 532.3 464.4C523.4 471.4 512.1 478.7 500.6 482.4C489.1 486 474.9 487 463.2 486.2C451.4 485.3 441.2 479.3 430.1 477.1C418.9 475 407 476.3 396.5 473.5C386 470.7 374.1 466.6 367.1 460.4C360.1 454.1 359.5 443.7 354.2 435.9C348.8 428.1 340.7 422.1 335.1 413.7C329.6 405.3 323.4 395.8 321.1 385.5C318.8 375.2 317.1 362.3 321.6 351.9C326 341.5 335.3 329 347.9 323.2C360.4 317.4 382.8 318.8 396.7 317C410.5 315.3 420.5 315.2 431.2 312.8C442 310.3 450.8 304 461 302.3C471.2 300.6 481.5 302.6 492.6 302.6C503.7 302.7 516.1 300.9 527.5 302.6C538.9 304.2 550.6 307.7 561.1 312.4C571.6 317.2 581.7 323.5 590.4 330.9C599.1 338.4 612 347.4 613.2 357.4Z",
      label: [428, 404]
    },
    about: {
      coast:
        "M261.8 422.7C260.9 428.7 255.9 434.9 251.4 439.7C246.9 444.6 240.1 447.8 234.7 451.6C229.4 455.4 224.8 459.2 219.2 462.5C213.6 465.8 207.7 469.7 201.1 471.4C194.5 473.1 186.6 473.2 179.5 472.5C172.5 471.8 165.4 469.4 158.7 467.3C152 465.1 145.5 462.8 139.4 459.7C133.3 456.6 126.7 453.2 122 448.7C117.3 444.3 113.5 438.5 111.4 433C109.2 427.6 110 421.5 109 415.9C108.1 410.2 105.5 404.6 105.8 399.1C106 393.5 108.1 387.9 110.5 382.6C112.8 377.3 116.4 372.8 119.8 367.3C123.1 361.8 125.5 354.7 130.6 349.6C135.7 344.5 142.7 337.4 150.4 336.6C158 335.9 169 341.2 176.4 344.9C183.9 348.7 189.3 355.6 195 359.4C200.7 363.2 205.9 364.6 210.8 367.7C215.7 370.8 219.2 374.5 224.4 377.9C229.6 381.2 236.7 383.6 242.1 387.8C247.5 392.1 253.6 397.5 256.9 403.3C260.2 409.1 262.7 416.6 261.8 422.7Z",
      contour:
        "M281.9 425.7C280.9 433.2 274.4 440.9 268.7 446.7C262.9 452.6 254.1 456.3 247.4 460.9C240.8 465.6 235.5 470.5 228.7 474.6C221.9 478.8 214.7 483.9 206.6 485.8C198.4 487.7 188.5 487.1 179.9 486.1C171.2 485.1 162.9 482 154.6 479.6C146.4 477.1 137.9 475.1 130.3 471.4C122.8 467.7 114.8 463.1 109.4 457.5C103.9 451.9 100.4 444.5 97.6 437.8C94.8 431.1 93.8 424.1 92.5 417.3C91.2 410.4 89.2 403.4 89.8 396.7C90.4 389.9 93.4 383.3 96.1 376.8C98.9 370.3 102.6 364.5 106.5 357.6C110.4 350.7 113.1 341.5 119.4 335.4C125.8 329.3 135 321.9 144.4 320.9C153.9 319.9 166.9 325 176 329.3C185.2 333.7 192.2 342.1 199.2 347C206.1 351.9 211.6 355 217.7 358.9C223.8 362.7 229.5 365.9 235.9 369.9C242.3 373.9 249.7 377.6 256.2 382.9C262.7 388.2 270.7 394.6 274.9 401.7C279.2 408.9 283 418.2 281.9 425.7Z",
      label: [200, 428]
    }
  };

  const islets = [
    {
      coast:
        "M342 290.5C341.8 292.9 338.8 295.7 335.6 296.3C332.5 297 327.1 295.4 323.2 294.3C319.3 293.3 315.3 292 312.1 289.9C308.9 287.9 305.2 284.7 304 282.2C302.8 279.7 303.9 277 304.7 274.7C305.6 272.4 306.5 269.7 309.1 268.4C311.7 267.2 316.9 266 320.6 267.1C324.2 268.1 328.2 272.4 331 274.8C333.7 277.3 335.1 279.2 337 281.8C338.8 284.4 342.2 288 342 290.5Z",
      contour:
        "M346.8 292.5C346.6 295.5 342.6 298.8 338.7 299.5C334.8 300.3 328.2 298.1 323.4 296.8C318.7 295.5 313.9 294 310.1 291.5C306.2 289.1 301.9 285.3 300.4 282.2C298.8 279.2 299.9 275.9 300.8 273C301.8 270.2 302.9 266.8 306.1 265.3C309.4 263.8 315.8 262.7 320.3 264C324.7 265.4 329.6 270.3 332.9 273.3C336.2 276.2 337.8 278.6 340.2 281.8C342.5 285 347.1 289.5 346.8 292.5Z"
    },
    {
      coast:
        "M359.6 300C359.6 301.4 358.1 303.4 356.5 304.3C354.9 305.3 352.1 305.6 350 305.6C347.9 305.5 345.3 305.2 343.7 304.2C342 303.3 339.9 301.4 339.9 300C339.9 298.6 341.8 296.6 343.5 295.7C345.2 294.8 347.9 294.6 350 294.7C352.1 294.7 354.7 294.9 356.3 295.8C357.9 296.7 359.6 298.6 359.6 300Z",
      contour:
        "M361.9 300C362 301.7 359.9 304.2 358 305.3C356 306.4 352.6 306.7 350 306.7C347.4 306.6 344.4 306.2 342.4 305.1C340.4 304 337.9 301.7 337.9 300C337.8 298.3 340 295.8 342 294.7C344.1 293.6 347.4 293.4 350 293.4C352.6 293.5 355.6 293.8 357.6 294.9C359.6 296 361.9 298.3 361.9 300Z"
    },
    {
      coast:
        "M594.5 254.1C595.8 255.7 596 259.3 594.6 261.8C593.3 264.2 589.4 266.5 586.5 268.6C583.5 270.7 580.1 273.6 576.9 274.4C573.7 275.1 569.1 274.5 567.5 273.1C565.8 271.6 566.9 268.2 567.1 265.7C567.2 263.2 566.6 260.5 568.3 258.1C570.1 255.7 574.5 252.2 577.5 251.2C580.6 250.1 583.9 251.4 586.8 251.9C589.6 252.3 593.2 252.4 594.5 254.1Z",
      contour:
        "M598 252.2C599.6 254.2 599.6 258.7 597.9 261.7C596.2 264.6 591.4 267.4 587.7 269.9C584.1 272.4 580.1 276 576.3 276.9C572.5 277.8 566.9 277.1 564.9 275.3C562.9 273.6 564 269.5 564.1 266.5C564.2 263.5 563.5 260.1 565.6 257.2C567.8 254.2 573.3 250.2 577 249C580.8 247.7 584.8 249.1 588.2 249.6C591.7 250.2 596.4 250.2 598 252.2Z"
    },
    {
      coast:
        "M74.3 294.4C73.1 295.9 69.9 296.6 67.4 296.5C64.9 296.4 61.9 295.3 59.2 294C56.6 292.7 53.6 290.8 51.7 288.5C49.8 286.3 47.7 282.7 47.9 280.5C48 278.4 50.4 276.3 52.6 275.7C54.7 275 58.1 275.8 60.8 276.6C63.4 277.4 66.3 278.5 68.7 280.3C71 282.1 73.9 285 74.8 287.4C75.8 289.7 75.5 292.9 74.3 294.4Z",
      contour:
        "M77.3 296.4C75.8 298.3 71.7 299 68.6 298.9C65.5 298.7 61.9 297.3 58.7 295.6C55.5 294 51.9 291.7 49.6 289C47.3 286.3 44.9 282 45 279.4C45.2 276.8 47.9 274.2 50.4 273.3C53 272.5 57.2 273.4 60.5 274.4C63.7 275.4 67.2 277 70 279.2C72.9 281.4 76.4 284.8 77.6 287.7C78.8 290.5 78.8 294.6 77.3 296.4Z"
    },
    {
      coast:
        "M341.9 510.4C342.4 512.7 340.8 516.2 337.7 517.5C334.6 518.8 327.7 518.4 323.3 518.2C318.8 518 315.4 517.3 311.2 516.5C307 515.6 301.1 514.8 298.3 513C295.5 511.2 294 507.8 294.4 505.6C294.8 503.4 297.8 501.2 300.8 499.7C303.7 498.2 308 496.6 312.1 496.5C316.1 496.4 321.4 497.9 325.1 499.1C328.9 500.3 331.7 501.9 334.5 503.8C337.2 505.7 341.3 508.1 341.9 510.4Z",
      contour:
        "M347.6 511C348.3 513.8 346 518.1 342.2 519.6C338.3 521.2 329.7 520.5 324.3 520.2C318.9 520 314.9 519.2 309.9 518.1C304.9 517.1 297.8 516.2 294.3 514C290.9 511.8 288.7 507.8 289.1 505.1C289.5 502.4 293.2 499.6 296.8 497.8C300.4 496 305.9 494.3 310.9 494.2C315.8 494.1 322.2 495.7 326.7 497.2C331.2 498.6 334.5 500.6 338 502.9C341.5 505.2 346.9 508.2 347.6 511Z"
    }
  ];

  /* Voyage between the chapters, in reading order. */
  const route = [
    { path: "M300 128C318 98 342 92 362 108", head: "M358.5 99.7L362 108L353.1 106.4" },
    { path: "M545 216C566 246 562 284 540 312", head: "M548.3 308.5L540 312L541.5 303.1" },
    { path: "M340 398C318 384 292 392 272 410", head: "M280.8 407.9L272 410L275 401.5" }
  ];

  const waves = [
    "M372 46c4-4 8-4 12 0s8 4 12 0",
    "M386 58c4-4 8-4 12 0s8 4 12 0",
    "M30 330c4-4 8-4 12 0s8 4 12 0",
    "M42 342c4-4 8-4 12 0s8 4 12 0",
    "M574 502c4-4 8-4 12 0s8 4 12 0",
    "M588 514c4-4 8-4 12 0s8 4 12 0",
    "M418 252c4-4 8-4 12 0s8 4 12 0",
    "M196 520c4-4 8-4 12 0s8 4 12 0",
    "M30 470c4-4 8-4 12 0s8 4 12 0"
  ];
</script>

<svg
  class={cx("site-map", className)}
  data-comp={compName}
  viewBox="0 0 640 560"
  xmlns="http://www.w3.org/2000/svg"
  focusable="false"
>
  <defs>
    <!-- Watercolour bleed: roughen the edges of the wash a little. -->
    <filter id="site-map-wash" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </defs>

  <!-- Water -->
  <g class="water" aria-hidden="true" filter="url(#site-map-wash)">
    {#each Object.values(islands) as island, i (i)}
      <path class="wash-far" d={island.contour} />
      <path class="wash-near" d={island.coast} />
    {/each}
    {#each islets as islet, i (i)}
      <path class="wash-far" d={islet.contour} />
      <path class="wash-near" d={islet.coast} />
    {/each}
  </g>

  <g class="ink" aria-hidden="true">
    {#each Object.values(islands) as island, i (i)}
      <path class="depth" d={island.contour} />
    {/each}
    {#each islets as islet, i (i)}
      <path class="land" d={islet.coast} />
    {/each}
    {#each waves as wave, i (i)}
      <path class="wave" d={wave} />
    {/each}

    <!-- Route -->
    {#each route as leg, i (i)}
      <path class="route" d={leg.path} />
      <path class="route-head" d={leg.head} />
    {/each}

    <!-- Little boat between Work and About -->
    <g class="boat" transform="translate(236 304) rotate(-6)">
      <path d="M-14 4h28l-5 7h-18z" />
      <path d="M0 4v-24" />
      <path d="M1-19c7 4 10 12 11 20h-11z" />
      <path d="M-1-15c-5 3-8 9-9 16h9z" />
    </g>

    <!-- Cartouche -->
    <text class="map-title" x="26" y="44">The Diary Archipelago</text>
    <path class="title-rule" d="M26 54c40-4 92 3 150-2 22-2 44 0 62 2" />

    <!-- Compass -->
    <g class="compass" transform="translate(598 60)">
      <circle r="21" />
      <circle r="2" class="filled" />
      <path class="filled" d="M0-25 6 0H-6z" />
      <path d="M-6 0H6L0 25z" />
      <path d="M-25 0h-6M25 0h6M0 25v6" />
      <text class="compass-n" y="-31">N</text>
    </g>

    <!-- Scale bar -->
    <g class="scale" transform="translate(34 522)">
      <rect class="filled" x="0" width="24" height="7" />
      <rect x="24" width="24" height="7" />
      <rect class="filled" x="48" width="24" height="7" />
      <rect x="72" width="24" height="7" />
      <text class="scale-label" x="0" y="24">0</text>
      <text class="scale-label" x="96" y="24">4 chapters</text>
    </g>
  </g>

  <!-- Islands = chapters -->
  {#each chapters as chapter (chapter.key)}
    {@const island = islands[chapter.key]}
    {@const [x, y] = island.label}
    <a
      class="island"
      data-island={chapter.key}
      href={chapter.href}
      aria-label={`Chapter ${chapter.number}: ${chapter.title}, ${chapter.folioLabel}`}
    >
      <path class="focus-ring" d={island.contour} />
      <path class="land" d={island.coast} />

      <g class="art">
        {#if chapter.key === "work"}
          <!-- workshop with a smoking chimney -->
          <g transform="translate(122 160)">
            <path class="paper" d="M-17 2V25H17V2L0-13z" />
            <path d="M-23 6 0-14 23 6" />
            <path d="M-4 25V14h8v11" />
            <path d="M9-6v-9h5v13" />
            <path d="M12-20c-6-3 3-7-1-11-3-3 3-6 1-9" />
            <path d="M-30 26c18 3 40 2 60-1" />
          </g>
        {:else if chapter.key === "blog"}
          <!-- lighthouse -->
          <g transform="translate(404 150)">
            <path class="paper" d="M-9 22-5-12H5l4 34z" />
            <path d="M-8 10H8M-6.5-1h13" />
            <path class="paper" d="M-6-12v-8H6v8" />
            <path d="M-8-20 0-28 8-20" />
            <path class="ray" d="M11-18 26-24M11-13l15 2M-11-18l-15-6M-11-13l-15 2" />
            <path d="M-20 23c5-5 9-5 13 0 4-5 9-5 13 0 4-5 9-5 13 0" />
          </g>
        {:else if chapter.key === "photos"}
          <!-- mountain with a snow cap, and a small sun -->
          <g transform="translate(524 392)">
            <path class="paper" d="M-38 12-14-22-4-9 8-28 38 12z" />
            <path class="paper" d="M2-19 8-28l6 9-3 3-3-3-3 3z" />
            <path d="M-22 6l7-11M-12 8l6-9M16 4l6 8M24 2l5 7" />
            <circle cx="-30" cy="-26" r="6" />
          </g>
        {:else}
          <!-- a single tree: where the author lives -->
          <g transform="translate(146 398)">
            <path d="M0 20V2M0 10l-6-5M0 7l5-4" />
            <path class="paper" d="M-13 2c-7-1-8-11-1-14 0-8 12-11 16-5 7-3 13 4 9 10 6 4 0 12-7 10-4 5-13 4-17-1z" />
            <path d="M-20 21c12 2 28 2 40-1" />
          </g>
        {/if}
      </g>

      <g class="label">
        <circle class="dot" cx={x - 16} cy={y - 39} r="10" />
        <text class="dot-n" x={x - 16} y={y - 35}>{chapter.number}</text>
        <text class="label-jp" lang="ja" x={x - 1} y={y - 34}>{chapter.jp}</text>
        <text class="label-name" {x} {y}>{chapter.title}</text>
        <text class="label-count" {x} y={y + 22}>{chapter.folioLabel}</text>
      </g>
    </a>
  {/each}
</svg>

<style>
  @layer components {
    .site-map {
      display: block;
      inline-size: 100%;
      block-size: auto;
      color: var(--color-ink);
      overflow: visible;
    }

    .wash-far {
      fill: var(--color-wash);
      opacity: 0.45;
    }

    .wash-near {
      fill: none;
      stroke: var(--color-wash);
      stroke-width: 16;
      stroke-linejoin: round;
    }

    .ink {
      fill: none;
      stroke: currentColor;
      stroke-width: 1.5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .depth {
      stroke: var(--color-ink-soft);
      stroke-width: 1;
      stroke-dasharray: 1 5;
      opacity: 0.7;
    }

    .land {
      fill: var(--color-sand);
      stroke: currentColor;
      stroke-width: 2;
      stroke-linejoin: round;
      transition: fill 200ms var(--ease-out);
    }

    .wave {
      stroke-width: 1.25;
      opacity: 0.75;
    }

    .route {
      stroke-width: 1.75;
      stroke-dasharray: 0.5 6;
    }

    .route-head {
      stroke-width: 1.75;
    }

    .boat {
      fill: var(--color-paper);
      stroke-width: 1.4;
    }

    .filled {
      fill: currentColor;
    }

    .compass circle:not(.filled),
    .compass path:not(.filled),
    .scale rect:not(.filled) {
      fill: var(--color-paper);
    }

    .map-title,
    .compass-n,
    .scale-label,
    .label-name,
    .label-count {
      font-family: var(--font-hand);
      fill: currentColor;
      stroke: none;
    }

    .map-title {
      font-size: 22px;
      font-weight: 700;
    }

    .title-rule {
      stroke-width: 1.25;
    }

    .compass-n {
      font-size: 15px;
      font-weight: 700;
      text-anchor: middle;
    }

    .scale-label {
      font-size: 14px;
      text-anchor: middle;
    }

    .island {
      color: var(--color-ink);
      text-decoration: none;
      cursor: pointer;
      outline: none;
    }

    .art {
      fill: none;
      stroke: currentColor;
      stroke-width: 1.5;
      stroke-linecap: round;
      stroke-linejoin: round;

      .paper {
        fill: var(--color-paper);
      }

      .ray {
        stroke-dasharray: 3 3;
      }
    }

    .dot {
      fill: currentColor;
    }

    .dot-n {
      font-family: var(--font-body);
      font-size: 12px;
      font-weight: 800;
      fill: var(--color-paper);
      text-anchor: middle;
    }

    .label-jp {
      font-family: var(--font-jp);
      font-size: 13px;
      letter-spacing: 0.12em;
      fill: currentColor;
    }

    .label-name {
      font-size: 30px;
      font-weight: 700;
      text-anchor: middle;
    }

    .label-count {
      font-size: 15px;
      text-anchor: middle;
    }

    .focus-ring {
      fill: none;
      stroke: currentColor;
      stroke-width: 2.5;
      stroke-dasharray: 7 5;
      opacity: 0;
    }

    .island:is(:hover, :focus-visible) .land {
      fill: var(--color-butter);
    }

    .island:is(:hover, :focus-visible) .label-name {
      text-decoration: underline;
      text-decoration-thickness: 2px;
      text-underline-offset: 4px;
    }

    .island:focus-visible .focus-ring {
      opacity: 1;
    }

    @media (forced-colors: active) {
      .island:focus-visible .focus-ring {
        stroke: Highlight;
      }
    }
  }
</style>
