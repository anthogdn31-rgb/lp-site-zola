#!/bin/bash
# =====================================================================
#  Borne d'orientation - Lycée professionnel Émile Zola (Hennebont)
#  Installation en mode kiosque sur Raspberry Pi OS (Bookworm ou plus récent)
#  Usage : décompresser borne-zola.zip, ouvrir un terminal dans le dossier
#          obtenu (celui qui contient index.html) puis lancer :
#          bash install-borne.sh
# =====================================================================
set -e
SRC="$(cd "$(dirname "$0")" && pwd)"
DEST="$HOME/borne-zola"
if [ ! -f "$SRC/index.html" ] || [ ! -f "$SRC/data/contenus.js" ]; then
  echo "Erreur : lancez ce script depuis le dossier de la borne (index.html, css/, js/, data/, images/, fonts/)."
  exit 1
fi
echo "==> Copie de l'application dans $DEST"
mkdir -p "$DEST"
# Copie du dossier complet (pages, styles, scripts, contenus, images, polices)
for d in css js data images fonts; do
  rm -rf "$DEST/$d"
  cp -r "$SRC/$d" "$DEST/$d"
done
cp "$SRC/index.html" "$DEST/index.html"
for f in LISEZMOI.md DOSSIER-TECHNIQUE.md; do [ -f "$SRC/$f" ] && cp "$SRC/$f" "$DEST/$f"; done

# --- Navigateur Chromium -------------------------------------------------
if command -v chromium >/dev/null 2>&1; then BROWSER=chromium
elif command -v chromium-browser >/dev/null 2>&1; then BROWSER=chromium-browser
else
  echo "==> Installation de Chromium (connexion Internet nécessaire une seule fois)"
  sudo apt-get update && (sudo apt-get install -y chromium || sudo apt-get install -y chromium-browser)
  if command -v chromium >/dev/null 2>&1; then BROWSER=chromium; else BROWSER=chromium-browser; fi
fi
echo "==> Navigateur : $BROWSER"

# --- Script de lancement (relance automatique si le navigateur se ferme) -----
cat > "$DEST/lancer-borne.sh" <<EOS
#!/bin/bash
# Lance la borne en plein écran et la relance si elle se ferme.
sleep 3
while true; do
  rm -f \$HOME/.config/chromium/Singleton* 2>/dev/null
  $BROWSER --kiosk --noerrdialogs --disable-infobars --incognito \\
    --no-first-run --disable-session-crashed-bubble --password-store=basic \\
    --disable-pinch --overscroll-history-navigation=0 \\
    --disable-features=Translate,TouchpadOverscrollHistoryNavigation \\
    --check-for-update-interval=31536000 --autoplay-policy=no-user-gesture-required \\
    "file://$DEST/index.html"
  sleep 2
done
EOS
chmod +x "$DEST/lancer-borne.sh"

# --- Démarrage automatique selon l'environnement graphique ----------------
if [ -d /etc/xdg/labwc ] || command -v labwc >/dev/null 2>&1; then
  echo "==> Environnement labwc (Wayland) détecté"
  mkdir -p "$HOME/.config/labwc"
  touch "$HOME/.config/labwc/autostart"
  grep -q "lancer-borne.sh" "$HOME/.config/labwc/autostart" || echo "$DEST/lancer-borne.sh &" >> "$HOME/.config/labwc/autostart"
fi
if [ -f "$HOME/.config/wayfire.ini" ]; then
  echo "==> Environnement Wayfire détecté"
  grep -q "lancer-borne.sh" "$HOME/.config/wayfire.ini" || printf "\n[autostart]\nborne = %s\n" "$DEST/lancer-borne.sh" >> "$HOME/.config/wayfire.ini"
fi
# X11 / LXDE (anciennes versions) : entrée XDG standard
mkdir -p "$HOME/.config/autostart"
cat > "$HOME/.config/autostart/borne-zola.desktop" <<EOD
[Desktop Entry]
Type=Application
Name=Borne Lycée Zola
Exec=$DEST/lancer-borne.sh
X-GNOME-Autostart-enabled=true
EOD
# Éviter un double lancement sous labwc (autostart + XDG)
if grep -q "lancer-borne.sh" "$HOME/.config/labwc/autostart" 2>/dev/null; then
  echo "Hidden=true" >> "$HOME/.config/autostart/borne-zola.desktop"
fi

# --- Réglages du Raspberry Pi -----------------------------------------------
if command -v raspi-config >/dev/null 2>&1; then
  echo "==> Connexion automatique au bureau et désactivation de la mise en veille de l'écran"
  sudo raspi-config nonint do_boot_behaviour B4 || true
  sudo raspi-config nonint do_blanking 1 || true
fi

echo
echo "Installation terminée. Redémarrez avec : sudo reboot"
echo "La borne s'ouvrira automatiquement en plein écran."
