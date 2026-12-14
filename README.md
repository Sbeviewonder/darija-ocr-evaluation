# Darija OCR Evaluation

Six original Moroccan Darija fixture cards show how transcription errors affect a downstream keyword classifier. The evaluation separates the original image text, transcript, matching status, and predicted category.

```powershell
node evaluate.mjs
node --test
```

The three Latin-transliterated cards include recorded Windows en-US OCR results. The three Arabic-script transcripts are illustrative. In the Food example, the recorder read the initial lowercase L in `lmakla` as uppercase I, and the keyword rule consequently returned Uncategorized.

To repeat the Latin measurement in Windows PowerShell 5.1 with the en-US OCR language installed, run `.\measure-latin-ocr.ps1` from the repository root. This overwrites the local measurement snapshot. The sample is intentionally small and uses synthetic text and images.

[Case study](https://sbeviewonder.github.io/case-studies/multilingual-ocr.html) · [Interactive fixture gallery](https://sbeviewonder.github.io/ocr-gallery.html)
