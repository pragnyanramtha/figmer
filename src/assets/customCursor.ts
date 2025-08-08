export function makeCrosshairCursor(): string {
    const size = 32;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    if (!ctx) return '';

    ctx.strokeStyle = '#000'; // black
    ctx.lineWidth = 2;

    // Cross lines
    ctx.beginPath();
    ctx.moveTo(size / 2, 0);
    ctx.lineTo(size / 2, size);
    ctx.moveTo(0, size / 2);
    ctx.lineTo(size, size / 2);
    ctx.stroke();

    // Center square
    const squareSize = 6;
    ctx.strokeRect(
        (size - squareSize) / 2,
        (size - squareSize) / 2,
        squareSize,
        squareSize
    );

    return canvas.toDataURL('image/png');
}
