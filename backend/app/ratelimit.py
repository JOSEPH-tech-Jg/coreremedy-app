from slowapi import Limiter
from slowapi.util import get_remote_address

# A single shared limiter so rate-limit counters are consistent across routers
# and can be reset easily (e.g. in tests).
limiter = Limiter(key_func=get_remote_address)
