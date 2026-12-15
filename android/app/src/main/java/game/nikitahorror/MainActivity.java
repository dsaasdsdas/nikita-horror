package game.nikitahorror;
import android.app.Activity;
import android.os.Bundle;
import android.view.View;
import android.webkit.*;
import android.net.Uri;
import android.content.Intent;
import androidx.webkit.WebViewAssetLoader;
public class MainActivity extends Activity {
 private WebView game;
 @Override public void onCreate(Bundle state){
  super.onCreate(state); getWindow().addFlags(128); fullscreen();
  WebView.setWebContentsDebuggingEnabled(false);
  game=new WebView(this); setContentView(game);
  WebSettings s=game.getSettings();s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setMediaPlaybackRequiresUserGesture(false);s.setAllowFileAccess(false);s.setAllowContentAccess(false);
  WebViewAssetLoader files=new WebViewAssetLoader.Builder().addPathHandler("/",new WebViewAssetLoader.AssetsPathHandler(this)).build();
  game.setWebViewClient(new WebViewClient(){
   @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){return files.shouldInterceptRequest(r.getUrl());}
   @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){Uri u=r.getUrl();
    if("https".equals(u.getScheme())&&"appassets.androidplatform.net".equals(u.getHost())&&u.getPort()==-1)return false;
    if("https://t.me/boshda".equals(u.toString())){
     try{startActivity(new Intent(Intent.ACTION_VIEW,u));}catch(android.content.ActivityNotFoundException ignored){android.widget.Toast.makeText(MainActivity.this,"Браузер недоступен",android.widget.Toast.LENGTH_SHORT).show();}
    }
    return true;}
  });
  game.setWebChromeClient(new WebChromeClient());
  game.loadUrl("https://appassets.androidplatform.net/index.html");
 }
 private void fullscreen(){getWindow().getDecorView().setSystemUiVisibility(5894);}
 @Override public void onWindowFocusChanged(boolean focus){super.onWindowFocusChanged(focus);if(focus)fullscreen();}
 @Override protected void onPause(){game.evaluateJavascript("document.querySelector('#pause-touch')?.click()",null);game.onPause();super.onPause();}
 @Override protected void onResume(){super.onResume();if(game!=null)game.onResume();}
 @Override public void onBackPressed(){game.evaluateJavascript("document.querySelector('#pause-touch')?.click()",null);}
}
