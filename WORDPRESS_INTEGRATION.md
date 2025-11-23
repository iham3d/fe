# WordPress Integration Guide

This guide will help you integrate the Foodengine AI Chatbot into your WordPress website.

## Method 1: Using a Custom HTML Plugin (Easiest)

### Step 1: Install a Custom HTML Plugin
1. Log in to your WordPress admin panel
2. Go to **Plugins → Add New**
3. Search for "Insert Headers and Footers" or "Simple Custom CSS and JS"
4. Install and activate the plugin

### Step 2: Add the Chatbot Script
1. Go to **Settings → Insert Headers and Footers** (or similar)
2. In the **Footer Scripts** section, add this code:

```html
<script>
  // Configuration - Change this to your server URL
  window.CHATBOT_API_URL = 'http://your-server-url:3000/api/chat';
</script>
<script src="http://your-server-url:3000/chatbot-widget.js"></script>
```

3. Replace `your-server-url` with your actual server URL
4. Click **Save**

That's it! The chatbot will now appear on all pages of your website.

## Method 2: Adding to Theme Files (Advanced)

### Option A: Edit footer.php
1. Go to **Appearance → Theme Editor**
2. Find and click on **footer.php** in the right sidebar
3. Before the closing `</body>` tag, add:

```php
<script>
  window.CHATBOT_API_URL = '<?php echo esc_url('http://your-server-url:3000/api/chat'); ?>';
</script>
<script src="<?php echo esc_url('http://your-server-url:3000/chatbot-widget.js'); ?>"></script>
```

4. Click **Update File**

### Option B: Using functions.php (Recommended for developers)
1. Go to **Appearance → Theme Editor**
2. Find and click on **functions.php**
3. Add this code at the bottom:

```php
function foodengine_chatbot_scripts() {
    // Configuration
    wp_add_inline_script('jquery', '
        window.CHATBOT_API_URL = "' . esc_url('http://your-server-url:3000/api/chat') . '";
    ');

    // Chatbot widget script
    wp_enqueue_script(
        'foodengine-chatbot',
        'http://your-server-url:3000/chatbot-widget.js',
        array(),
        '1.0.0',
        true
    );
}
add_action('wp_enqueue_scripts', 'foodengine_chatbot_scripts');
```

4. Click **Update File**

## Method 3: Using a Code Snippets Plugin

1. Install the "Code Snippets" plugin
2. Go to **Snippets → Add New**
3. Give it a name like "Foodengine Chatbot"
4. Paste this code:

```php
add_action('wp_footer', function() {
    ?>
    <script>
        window.CHATBOT_API_URL = '<?php echo esc_url('http://your-server-url:3000/api/chat'); ?>';
    </script>
    <script src="<?php echo esc_url('http://your-server-url:3000/chatbot-widget.js'); ?>"></script>
    <?php
});
```

5. Set it to run on "Frontend" only
6. Save and activate

## Customization

You can customize the chatbot by editing the `CONFIG` object in `chatbot-widget.js`:

```javascript
const CONFIG = {
    apiUrl: 'http://your-server-url:3000/api/chat',
    primaryColor: '#FF6B6B',              // Change the color
    headerText: 'Foodengine Assistant',    // Change the header text
    placeholderText: 'Ask me anything...', // Change the placeholder
    initialMessage: 'Hi! How can I help?'  // Change the greeting
};
```

## Hosting the Chatbot Server

### Option 1: Deploy to a VPS (DigitalOcean, Linode, etc.)
1. Upload the files to your VPS
2. Install Node.js
3. Run `npm install`
4. Set up your `.env` file with your API key
5. Run `npm start`
6. Use a process manager like PM2 to keep it running

### Option 2: Deploy to Heroku
1. Create a Heroku account
2. Install Heroku CLI
3. Run:
```bash
heroku create your-chatbot-name
git push heroku main
heroku config:set ANTHROPIC_API_KEY=your_key_here
```

### Option 3: Deploy to Vercel/Netlify
These platforms work great for serverless deployments.

## Troubleshooting

### Chatbot doesn't appear
- Check browser console for errors
- Verify the script URL is correct
- Clear WordPress cache

### "Connection error" messages
- Verify your server is running
- Check CORS settings
- Ensure your API key is valid

### Styling conflicts
- Check for CSS conflicts with your theme
- Add `!important` to critical styles if needed

## Security Notes

1. **Use HTTPS**: Always serve your chatbot over HTTPS in production
2. **API Key Security**: Never expose your API key in frontend code
3. **Rate Limiting**: Consider adding rate limiting to prevent abuse
4. **CORS**: Configure CORS properly to only allow your domain

## Support

For issues or questions, please refer to the main README.md file.
