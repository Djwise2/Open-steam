# Open Steam

A static launcher for opening Steam links shared in Discord. No login, bot token, build step or backend is required.

[Create a shortcut](https://djwise2.github.io/Open-steam/generate.html) by pasting a Steam game store URL. Share the resulting HTTPS link. If your browser prompts you, choose Open Steam. The launcher also provides a manual button and a web store fallback.

## Supported links

- `?appid=620&mode=store` opens a store page in the Steam client.
- `?appid=620&mode=run` requests a game launch. Steam must be installed and the game available to your account.
- `?v=2#https://store.steampowered.com/app/620/Portal_2/` supports older shared store links.

The launcher only accepts numeric app IDs and the store and run actions. Browser and operating system settings determine whether the request succeeds. The page cannot confirm a successful launch.

## Theater Mode preview

[Theater Mode](theater/index.html) is a separate YouTube player preview. Paste a YouTube link and choose **Load video**. Use **Open on YouTube** if embedded playback is unavailable. Test it independently of the launcher and shortcut generator. When changing link handling, check the three formats above, malformed input and the manual fallback.

## Hosting

Publish the root of the main branch through GitHub Pages. Keep index.html and generate.html together.

[Session handoff](docs/handoff.md) · [Decisions](docs/decisions.md) · [Working agreements](AGENTS.md)

This community project is independent of Valve.
