import { createInertiaApp } from "@inertiajs/react";
import createServer from "@inertiajs/react/server";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import { renderToString } from "react-dom/server";

const pages = import.meta.glob([
    "./Pages/{About,Amenities,Blogs,Contact,Gallery,Home,Legal,Properties,PropertyOperations,RegulatoryCompliance}/**/*.jsx",
    "./Pages/{BlogShowsingle,Services,VirtualTour}.jsx",
]);

createServer((page) => {
    if (!page.props.seo) return null;

    return createInertiaApp({
        page,
        render: renderToString,
        resolve: (name) => resolvePageComponent(`./Pages/${name}.jsx`, pages),
        setup: ({ App, props }) => <App {...props} />,
    });
});
