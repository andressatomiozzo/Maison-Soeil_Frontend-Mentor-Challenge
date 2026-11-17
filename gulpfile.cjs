const gulp = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const purgecss = require("gulp-purgecss");

const paths = {
  scss: "src/styles/scss/**/*.scss",
  react: ["src/**/*.tsx", "public/index.html"],
  dest: "src/styles/css",
};

gulp.task("build-css", function () {
  return gulp
    .src(paths.scss)
    .pipe(sass().on("error", sass.logError))
    .pipe(
      purgecss({
        content: paths.react,

        defaultExtractor: (content) => {
          return content.match(/[\w-/:]+(?<!:)/g) || [];
        },
        
        safelist: {
          standard: ["html", "body", "*", ":root", "#root"],
        },
      }),
    )
    .pipe(gulp.dest(paths.dest));
});

gulp.task("watch", function () {
  gulp.watch(paths.scss, gulp.series("build-css"));
  gulp.watch(paths.react, gulp.series("build-css"));
});

gulp.task("default", gulp.series("build-css", "watch"));
