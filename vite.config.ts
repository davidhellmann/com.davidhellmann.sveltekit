import adapter from "@sveltejs/adapter-node";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vitest/config";
import ViteSvgSpriteWrapper from "vite-svg-sprite-wrapper";

const iconSprites = ["heroicons"];

export default defineConfig({
  plugins: [
    sveltekit({
      // Consult https://kit.svelte.dev/docs/integrations#preprocessors
      // for more information about preprocessors
      preprocess: vitePreprocess(),

      compilerOptions: {
        warningFilter: (warning) => !warning.code.startsWith("state_referenced_locally")
      },
      adapter: adapter({ out: "build", precompress: true }),
      inlineStyleThreshold: 32768
    }),

    ...iconSprites.map((icon) => {
      return ViteSvgSpriteWrapper({
        icons: `static/icons/${icon}/*.svg`,
        outputDir: `static/icons/sprites/${icon}/`,
        generateType: true,
        sprite: {
          shape: {
            transform: [
              {
                svgo: {
                  plugins: [
                    { name: "preset-default" },
                    {
                      name: "removeAttrs",
                      params: {
                        attrs: ["*:(data-*|style|class):*"]
                      }
                    },
                    {
                      name: "convertColors",
                      params: {
                        currentColor: true
                      }
                    },
                    "removeXMLNS"
                  ]
                }
              }
            ]
          }
        },
        typeName: `${icon.charAt(0).toUpperCase()}${icon.slice(1)}Icons`,
        typeFileName: `${icon}-icons`,
        typeOutputDir: "./src/lib/types/"
      });
    })
  ],
  test: {
    include: ["src/**/*.{test,spec}.{js,ts}"]
  },
  server: {
    host: "davidhellmann.sveltekit.test",
    port: 5173
  }
});
