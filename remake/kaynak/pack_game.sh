#!/bin/bash
# kullanim: pack_game.sh <Ad> <paket> <etiket> <index.html> <cikti> <port> <profil> <versionCode> <versionName> <banner.png> <icon96> <icon192>
set -e
NAME=$1; PKG=$2; LABEL=$3; HTML=$4; OUT=$5; PORT=$6; PROF=$7; VC=$8; VN=$9; BAN=${10}; I96=${11}; I192=${12}
T=/home/claude/apk/tools; W=/tmp/pk_$NAME; rm -rf $W; mkdir -p $W; cp -r /home/claude/eosapk/proj $W/proj; rm -rf $W/proj/build $W/proj/src/dk
P=$W/proj/src/$(echo $PKG | tr . /); mkdir -p $P
sed "s/package dk.sefblood.echoes;/package $PKG;/" /home/claude/eosapk/proj/src/dk/sefblood/echoes/MainActivity.java > $P/MainActivity.java
sed -i "s/package=\"dk.sefblood.echoes\"/package=\"$PKG\"/; s/android:versionCode=\"[0-9]*\"/android:versionCode=\"$VC\"/; s/android:versionName=\"[^\"]*\"/android:versionName=\"$VN\"/" $W/proj/AndroidManifest.xml
printf '<?xml version="1.0" encoding="utf-8"?>\n<resources><string name="app_name">%s</string></resources>' "$LABEL" > $W/proj/res/values/strings.xml
cp $BAN $W/proj/res/drawable-xhdpi/banner.png; cp $I96 $W/proj/res/mipmap-xhdpi/ic_launcher.png; cp $I192 $W/proj/res/mipmap-xxxhdpi/ic_launcher.png
cp $HTML $W/proj/assets/index.html; mkdir -p $W/proj/build/cls
cd $W && $T/aapt2 compile --dir proj/res -o proj/build/res.zip && $T/aapt2 link -o proj/build/base.apk -I $T/android.jar --manifest proj/AndroidManifest.xml -A proj/assets --min-sdk-version 21 --target-sdk-version 34 --java proj/build/gen -0 ogg -0 html proj/build/res.zip
javac --release 8 -cp $T/android.jar -d proj/build/cls $(find proj/src proj/build/gen -name '*.java') 2>/dev/null
(cd proj/build/cls && jar cf ../cls.jar .)
java -XX:+UnlockDiagnosticVMOptions -XX:-BytecodeVerificationRemote -cp $T/d8-fixed.jar com.android.tools.r8.D8 --release --lib $T/android.jar --min-api 21 --output proj/build proj/build/cls.jar 2>/dev/null
python3 /home/claude/apk/pack.py proj/build/base.apk proj/build/classes.dex unsigned.apk >/dev/null
node /home/claude/apk/signer/sign.cjs unsigned.apk $OUT/$NAME.apk /home/claude/apk/keys/hh-release-key.pem /home/claude/apk/keys/hh-release-cert.pem >/dev/null
# windows
mkdir -p $W/win && cp /home/claude/eoswin/go.mod $W/win/ && sed "s/\"47833\", \"echoes-of-sjaelland-profile\"/\"$PORT\", \"$PROF\"/" /home/claude/eoswin/main.go > $W/win/main.go && cp $HTML $W/win/index.html
(cd $W/win && GOOS=windows GOARCH=amd64 go build -ldflags "-s -w -H windowsgui" -o $NAME.exe . && rm -f $OUT/$NAME-Windows.zip && zip -q $OUT/$NAME-Windows.zip $NAME.exe)
mkdir -p $OUT/itch && cp $HTML $OUT/itch/index.html && (cd $OUT/itch && rm -f ../$NAME-itch-html5.zip && zip -q ../$NAME-itch-html5.zip index.html) && cp $HTML $OUT/index.html
ls -la $OUT
