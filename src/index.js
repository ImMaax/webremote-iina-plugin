if (
  !iina.preferences.get("start_script") ||
  !iina.preferences.get("stop_script")
) {
  iina.console.log("Script paths are not set! Setting them now...")

  iina.preferences.set("start_script", "~/Library/Application Support/com.colliderli.iina/plugins/webremote.iinaplugin-dev/bin/wr-http-online")
  iina.preferences.set("stop_script", "~/Library/Application Support/com.colliderli.iina/plugins/webremote.iinaplugin-dev/bin/wr-http-offline")

  iina.preferences.sync()
}

iina.event.on("iina.file-loaded", () => {
  let path = iina.preferences.get("start_script")
  iina.utils.exec(path, [""])
  iina.console.log("WebRemote HTTP Server On-line! Welcome!")
});

iina.event.on("iina.window-will-close", () => {
  let path = iina.preferences.get("stop_script")
  iina.utils.exec(path, [""])
  iina.console.log("WebRemote HTTP Server Off-line! Good-bye!")
})
