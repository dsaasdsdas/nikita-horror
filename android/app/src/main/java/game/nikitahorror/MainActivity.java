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
  game=new WebView(this); setContentView(game);
  WebSettings s=game.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setMediaPlaybackRequiresUserGesture(false);s.setAllowFileAccess(false);s.setAllowContentAccess(false);
  WebViewAssetLoader files=new WebViewAssetLoader.Builder().addPathHandler("/",new WebViewAssetLoader.AssetsPathHandler(this)).build();
  game.setWebViewClient(new WebViewClient(){
   @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){return files.shouldInterceptRequest(r.getUrl());}
   @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){if("appassets.androidplatform.net".equals(r.getUrl().getHost()))return false;if("https".equals(r.getUrl().getScheme()))startActivity(new Intent(Intent.ACTION_VIEW,r.getUrl()));return true;}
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
