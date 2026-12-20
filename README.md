# Linkstamp

Linkstamp turns a web address into a QR code you can download as a PNG. The code updates as you type, and you can change its colour and dot shape. An optional cat mode places a small cat illustration in the middle of the code.

## Features

- Generates a QR code live as you type or paste a link
- Adds `https://` automatically if you leave it out
- Four ink colours
- Square or rounded dots
- Cat mode, with a set of hand-drawn SVG cats and a button to switch between them
- Downloads the result as a PNG, named after the link

## Built with

- HTML, CSS and vanilla JavaScript, with no framework or build step
- [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT) for the QR data
- The Canvas API for drawing the code and exporting the PNG
- [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) (SIL Open Font License) from Google Fonts

## Notes

A QR code with an image over its centre hides some of its data. When cat mode is on, Linkstamp raises the error correction level from M to H so the code can still be read. Very long links produce dense codes that are harder to scan, so the app asks you to shorten anything over 1000 characters.

I built this to practise HTML, CSS and JavaScript on something that works end to end. I may add more of cats later, along with more customisation options.

## License

Released under the [MIT License](LICENSE).