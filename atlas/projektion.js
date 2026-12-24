// Natural-Earth-Projektion (Näherungspolynom von Patterson/Šavrič).
// Gibt Kartenkoordinaten zurück: x von 0 bis 1000, y wächst nach Süden.
function projiziere(lon, lat) {
  const l = lon * Math.PI / 180, p = lat * Math.PI / 180, p2 = p * p, p4 = p2 * p2;
  const x = l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4)));
  const y = p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)));
  const k = 500 / (Math.PI * 0.8707);
  return [500 + x * k, 260 - y * k];
}
if (typeof module !== 'undefined') module.exports = { projiziere };
