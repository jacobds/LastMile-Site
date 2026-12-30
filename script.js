// Start playback only when someone explicitly chooses the play button.
const film = document.getElementById('film');
document.getElementById('watch').addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  film.focus({ preventScroll: true });
  film.play().catch(() => {
    // The native controls remain usable when the browser blocks playback.
  });
});

// Local file URLs prevent the browser from loading a neighboring VTT file.
if (location.protocol === 'file:') {
  const captions = film.querySelector('track');
  const vtt = "WEBVTT\n\n00:00:00.000 --> 00:00:03.500\n[Gentle guitar over distant birds]\n\n00:00:12.000 --> 00:00:15.000\n[Bass and drums join the guitar]\n\n00:00:17.600 --> 00:00:19.950\n[Bicycle gears click]\n\n00:00:24.000 --> 00:00:27.500\n[Footsteps quicken as the music picks up]\n\n00:00:38.000 --> 00:00:41.000\n[The band drops back to a soft guitar riff]\n\n00:00:41.300 --> 00:00:43.450\n[Bicycle freewheel ticks]\n\n00:00:45.700 --> 00:00:48.450\n[Drum fill, then the full band returns]\n\n00:00:51.000 --> 00:00:53.600\n[Bicycle wheels whir]\n\n00:01:00.500 --> 00:01:03.800\n[The music softens]\n\n00:01:07.500 --> 00:01:10.900\n[A bicycle bell rings twice]\n";
  captions.src = URL.createObjectURL(new Blob([vtt], { type: 'text/vtt' }));
}
