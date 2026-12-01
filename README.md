# Odisha SafeHorti — ResidueSafe Odisha (`TX-AGR-02`)

**Pesticide Use Audit & Residue Traceability System for Export-Oriented Horticultural Producers in Odisha**

Built for **TechXpress Hackathon** by **Team ResidueSafe Odisha (ITER)**:
- Harsh Raj
- Aakash Kumar
- Shidhnath Kumar
- Prashansa Nidhi
- Gaurav Sikarwar

## Prototype Features
1. **30-Second Farmer Spray Log (Photo + Voice + Odia UI):** Bilingual English / ଓଡ଼ିଆ interface with pesticide bottle OCR simulation, voice fill, and offline-first PWA caching.
2. **Colour-Coded MRL Risk & Safe Harvest Engine:** Evaluates Pre-Harvest Interval (PHI) and EU (`0.01 mg/kg` default), UK, UAE/Gulf, and FSSAI MRL thresholds with Green / Amber / Red alerts.
3. **Instant QR Harvest Lot & Exporter Scan View:** Generates scannable lot QR codes linked to the farmer's AgriStack Farmer ID and spray diary for packhouses and exporters.
4. **FPO / State Horticulture Dashboard:** Real-time lot compliance table, export cluster readiness (`61+ APEDA FPOs`, `350+ MT`), and price premium benchmarks (`+20–40%`).
5. **WhatsApp Zero-App Fallback & 1-Click Lab Request:** Interactive Odia WhatsApp bot simulator and nearest NABL/APEDA Odisha lab test booking.

## Run Locally
Open `index.html` in any browser or serve statically:
```bash
python -m http.server 8080
```
