package com.apcanario.esc;

import android.view.WindowManager;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

// The WebView has no screen wake lock. engine/main.js calls keepOn({ on: true }) on play and ({ on: false }) on
// pause, through Capacitor.nativePromise('EscScreen', 'keepOn', ...): the screen stays on while esc plays and may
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
