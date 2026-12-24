package com.apcanario.esc;

import android.view.WindowManager;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

// The WebView has no screen wake lock. engine/main.js names this plugin on play and on
// pause, and engines/wake-lock-native.js calls keepOn({ on }) with Capacitor.nativePromise: the screen stays on while esc plays and may
// sleep when it does not. Part of the app, not a dependency.
@CapacitorPlugin(name = "EscScreen")
public class ScreenPlugin extends Plugin {
    @PluginMethod
    public void keepOn(PluginCall call) {
        final boolean on = Boolean.TRUE.equals(call.getBoolean("on", false));
        getActivity().runOnUiThread(() -> {
            if (on) getActivity().getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            else getActivity().getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            call.resolve();
        });
    }
}
