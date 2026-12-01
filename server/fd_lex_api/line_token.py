"""线侧门 K 票校验（本线 lex）——薄适配层，实现与安全面在 `fd-line-auth`。

配置由调用方注入（`LineTokenSettings`），本模块不再持有第二份实现。
"""

from __future__ import annotations

from fd_line_auth import (
    MAX_TTL_SECONDS,
    CustomerResolver,
    LineTokenIdentity,
    LineTokenRejected,
    LineTokenSettings,
    verify_line_token,
)

__all__ = [
    "MAX_TTL_SECONDS",
    "LineTokenIdentity",
    "LineTokenRejected",
    "LineTokenSettings",
    "CustomerResolver",
    "verify_line_token",
]
