#!/usr/bin/env python3
"""Translate ONE EN article to ID and append to blog-id.ts. Run: python3 translate_one_id.py <article_index>"""
import json, re, sys, os, urllib.request

FW_TOKEN = "fw_Twb...Hcrm"
FW_API = "https://api.fireworks.ai/inference/v1/chat/completions"
FW_MODEL = "accounts/fireworks/models/deepseek-v4-pro"

EN_PATH = "/home/ops123/adwatak/src/lib/blog-en.ts"
ID_PATH = "/home/ops123/adwatak/src/lib/blog-id.ts"
