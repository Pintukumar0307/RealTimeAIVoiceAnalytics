# Security notes

No secrets are included in this repository. Configure environment values locally.

The frontend must never contain Deepgram, LLM, database, JWT signing, or other server secrets.

Backend authorization is authoritative; UI role guards are only a usability layer.
