import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
        '!./resources/js/**/* copy.jsx',
    ],

    theme: {
            extend: {
                colors: {

                    // primary:,   
                    // secondary:,
                    // accent: ,
                    // background:,
                    // heading:,
                    // text:,

                    primary: 'rgb(var(--color-primary) / <alpha-value>)',
                     // Main brand color – Primary buttons, Schedule a Tour, CTA buttons
                    secondary: 'rgb(var(--color-secondary) / <alpha-value>)',
                    //  Footer, dark sections, navigation decorations
                    accent: 'rgb(var(--color-accent) / <alpha-value>)',
                    // Small highlights, decorative elements, labels and borders
                    background: 'rgb(var(--color-background) / <alpha-value>)',
                    // Main website background – page background and section backgrounds
                    heading: 'rgb(var(--color-heading) / <alpha-value>)',
                    // Body text – Paragraphs, descriptions and general content
                    text: 'rgb(var(--color-text) / <alpha-value>)',
                     // Light primary – Button hover, soft highlights and subtle backgrounds
                },
                fontFamily: {
                    sans: ['DM Sans', ...defaultTheme.fontFamily.sans],
                    serif: ['Playfair Display', ...defaultTheme.fontFamily.serif],
                },
                boxShadow: {
                    luxury: '0 12px 35px rgba(73,49,38,0.10)',
                },
            },
        },

    plugins: [forms],
};
