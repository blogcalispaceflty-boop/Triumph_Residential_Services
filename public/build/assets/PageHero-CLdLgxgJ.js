import{t as e}from"./ResponsiveHeroImage-N0rUpHVS.js";import{r as t,t as n}from"./app-DXEmB2in.js";import{t as r}from"./arrow-up-right-DR7m4xho.js";import{t as i}from"./map-pin-Q6qg4x2S.js";var a=n();function o({className:e=``}){return(0,a.jsxs)(`div`,{"aria-hidden":`true`,className:`pointer-events-none flex w-full items-center ${e}`,children:[(0,a.jsx)(`span`,{className:`h-px flex-1 bg-secondary/75`}),(0,a.jsx)(`span`,{className:`size-2 shrink-0 rotate-45 border-[1.5px] border-secondary bg-white`}),(0,a.jsx)(`span`,{className:`h-px flex-1 bg-secondary/75`})]})}function s(){return(0,a.jsx)(`div`,{"aria-hidden":`true`,className:`
                pointer-events-none
                absolute inset-x-0 bottom-[-1px]
                z-20 w-full
                h-[45px]
                sm:h-[60px]
                lg:h-[85px]
                xl:h-[100px]
            `,children:(0,a.jsxs)(`svg`,{viewBox:`0 0 1440 120`,preserveAspectRatio:`none`,className:`block h-full w-full`,xmlns:`http://www.w3.org/2000/svg`,children:[(0,a.jsx)(`path`,{d:`
                        M0 0
                        C90 70 180 79 320 73
                        C470 66 570 54 720 70
                        L720 120
                        L0 120Z
                    `,fill:`currentColor`,className:`text-primary`}),(0,a.jsx)(`path`,{d:`
                        M720 83
                        C890 76 1020 72 1140 47
                        C1250 24 1340 -2 1440 18
                        L1440 120
                        L720 120Z
                    `,fill:`currentColor`,className:`text-secondary`}),(0,a.jsx)(`path`,{d:`
                        M0 93
                        C120 52 220 55 360 68
                        C520 82 670 59 820 72
                        C980 85 1100 45 1220 29
                        C1310 17 1380 12 1440 34
                    `,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,className:`text-accent`}),(0,a.jsx)(`path`,{d:`
                        M0 108
                        C100 56 220 63 360 76
                        C520 91 650 66 810 80
                        C960 94 1080 61 1190 51
                        C1300 40 1380 47 1440 76
                        L1440 120
                        L0 120Z
                    `,fill:`currentColor`,className:`text-background`})]})})}function c({button:e,variant:n=`primary`}){if(e?.show===!1||!e?.label||!e?.href)return null;let i=e.icon,o=n===`primary`?`
                bg-primary
                text-white
                hover:bg-heading
                focus-visible:outline-primary
            `:`
                bg-secondary
                text-white
                hover:bg-accent
                focus-visible:outline-secondary
            `,s=/^(https?:\/\/|mailto:|tel:|#|\/\/)/i.test(e.href)?`a`:t;return(0,a.jsxs)(s,{href:e.href,className:`
        group inline-flex
        min-h-[38px] sm:min-h-[42px] min-w-0
        items-center justify-center
        gap-1.5 sm:gap-2
        rounded-full
        px-3 sm:px-5 py-2
        text-[11.5px] sm:text-[13px]
        font-semibold whitespace-nowrap
        shadow-sm
        transition-all duration-300
        focus-visible:outline-2
        focus-visible:outline-offset-2
        active:scale-[0.98]
     ${o}`,children:[i&&(0,a.jsx)(i,{size:15,strokeWidth:1.7,className:`shrink-0`}),(0,a.jsx)(`span`,{children:e.label}),n===`primary`&&(0,a.jsx)(r,{size:14,strokeWidth:2,className:`
                        shrink-0
                        transition-transform
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                    `})]})}function l({title:e,subtitle:t,description:n,icon:r,primaryButton:s,secondaryButton:l}){let u=r||i,d=s?.show!==!1&&s?.label&&s?.href,f=l?.show!==!1&&l?.label&&l?.href;return(0,a.jsxs)(`div`,{className:`
                relative isolate z-10
                w-full max-w-none
                overflow-hidden
                rounded-[18px] sm:rounded-[20px]
                border-[1.5px] border-primary
                bg-white
                py-3.5 pr-4 pl-5
                shadow-[0_14px_35px_-10px_rgba(19,35,48,0.26)]
                sm:py-5 sm:pr-6 sm:pl-7
                lg:max-w-[465px]
                xl:max-w-[490px]
            `,children:[(0,a.jsx)(`span`,{"aria-hidden":`true`,className:`
                    pointer-events-none
                    absolute inset-y-0 left-0
                    w-[5px]
                    bg-secondary
                `}),(0,a.jsxs)(`div`,{className:`
                    relative
                `,children:[t&&(0,a.jsxs)(`div`,{className:`
                            inline-flex w-fit
                            items-center gap-1.5
                            rounded-md
                            bg-primary/[0.08]
                            px-2.5 py-1
                            text-[10px] sm:text-[10.5px]
                            font-medium uppercase
                            tracking-[0.12em]
                            text-heading
                        `,children:[(0,a.jsx)(u,{size:12,strokeWidth:1.7,className:`shrink-0 text-heading`}),t]}),(0,a.jsx)(`h1`,{className:`
                        ${t?`mt-2 sm:mt-2.5`:``}
                        text-balance font-serif
                        text-[22px] sm:text-[28px] lg:text-[clamp(26px,3vw,36px)]
                        font-bold
                        leading-[1.12]
                        tracking-[-0.02em]
                        text-heading
                    `,children:e}),(0,a.jsx)(o,{className:`mt-2.5 sm:mt-3`}),n&&(0,a.jsx)(`p`,{className:`
                            mt-2 sm:mt-2.5
                            text-[12px] sm:text-[13.5px]
                            leading-[1.55]
                            text-text
                        `,children:n}),(d||f)&&(0,a.jsxs)(`div`,{className:`
                            mt-3.5 sm:mt-4 grid
                            items-center gap-2 sm:gap-3

                            ${d&&f?`grid-cols-2`:`grid-cols-1 max-w-[240px]`}
                        `,children:[(0,a.jsx)(c,{button:s,variant:`primary`}),(0,a.jsx)(c,{button:l,variant:`secondary`})]})]})]})}function u({title:t,subtitle:n,description:r,image:i=`Home0.webp`,alt:o,icon:c,height:u=`
        min-h-[380px]
        sm:min-h-[420px]
        lg:min-h-[450px]
        xl:min-h-[500px]
    `,primaryButton:d,secondaryButton:f,imagePosition:p=`50% 50%`}){let m=/^(https?:\/\/|\/|data:|blob:)/i.test(i)?i:`/images/hero/${i}`;return(0,a.jsxs)(`section`,{className:`
                relative isolate
                w-full overflow-hidden
                bg-background
                ${u}
            `,children:[(0,a.jsxs)(`div`,{className:`
                    pointer-events-none
                    absolute inset-0
                    -z-20
                    overflow-hidden
                `,children:[(0,a.jsx)(e,{src:m,alt:o||t,priority:!0,draggable:!1,style:{objectPosition:p},className:`
                        absolute inset-0
                        h-full w-full
                        object-cover
                    `}),(0,a.jsx)(`div`,{"aria-hidden":`true`,className:`pointer-events-none absolute inset-0 bg-gradient-to-t from-heading/55 via-heading/15 to-transparent lg:from-heading/30 lg:via-transparent`})]}),(0,a.jsx)(`div`,{className:`
                    relative mx-auto
                    flex w-full
                    flex-col
                    items-stretch
                    justify-end

                    px-3
                    pt-32
                    pb-[52px]

                    sm:px-5
                    sm:pt-36
                    sm:pb-[75px]

                    lg:items-start
                    lg:px-6
                    lg:pt-[90px]
                    lg:pb-[100px]

                    xl:pb-[115px]

                    ${u}
                `,children:(0,a.jsx)(l,{title:t,subtitle:n,description:r,icon:c,primaryButton:d,secondaryButton:f})}),(0,a.jsx)(s,{})]})}export{u as t};