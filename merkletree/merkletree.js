const listOf5hashes = [
  "8ac1b16b189a80e79f531ec92e3eaa09aa2c9453001883f5cc2da21497bfe873",
  "203d698fcc30e70f09db1e9079522fbf600a25f06652ce2aa3af2307b15a0d99",
  "e05b6eb3ff1d6679c66680ee77858b96ca33a50624cdce2edd364058762e0cd6",
  "ab05aebbb82a166df195ca4a8837bd64ba0055e3dd200ecd8d1de812a2751380",
  "9c511e7b314bd10b22c1a86c2c01ead815c75350ebf6b2543ca215a3d7c23424",
];

const dictOf5hashes = {
  root: "11132fe7a28f11818f992a1e54258b40b7e97f33db1dc3ad745c7130000c0202",
  proofs: {
    "8ac1b16b189a80e79f531ec92e3eaa09aa2c9453001883f5cc2da21497bfe873": [
      "sha256",
      [
        "sha256",
        [
          "sha256",
          "8ac1b16b189a80e79f531ec92e3eaa09aa2c9453001883f5cc2da21497bfe873",
          "203d698fcc30e70f09db1e9079522fbf600a25f06652ce2aa3af2307b15a0d99",
        ],
        "f1bd244971e0efffa7174a171fdf8b08ccd3e7964240e85ab8f198ddb74f9ed0",
      ],
      "9c511e7b314bd10b22c1a86c2c01ead815c75350ebf6b2543ca215a3d7c23424",
    ],
    "203d698fcc30e70f09db1e9079522fbf600a25f06652ce2aa3af2307b15a0d99": [
      "sha256",
      [
        "sha256",
        [
          "sha256",
          "8ac1b16b189a80e79f531ec92e3eaa09aa2c9453001883f5cc2da21497bfe873",
          "203d698fcc30e70f09db1e9079522fbf600a25f06652ce2aa3af2307b15a0d99",
        ],
        "f1bd244971e0efffa7174a171fdf8b08ccd3e7964240e85ab8f198ddb74f9ed0",
      ],
      "9c511e7b314bd10b22c1a86c2c01ead815c75350ebf6b2543ca215a3d7c23424",
    ],
    e05b6eb3ff1d6679c66680ee77858b96ca33a50624cdce2edd364058762e0cd6: [
      "sha256",
      [
        "sha256",
        "225fc5f1f8504b09fe59b30aec4110d0f56bda96640618a861c416c9fcf311e6",
        [
          "sha256",
          "e05b6eb3ff1d6679c66680ee77858b96ca33a50624cdce2edd364058762e0cd6",
          "ab05aebbb82a166df195ca4a8837bd64ba0055e3dd200ecd8d1de812a2751380",
        ],
      ],
      "9c511e7b314bd10b22c1a86c2c01ead815c75350ebf6b2543ca215a3d7c23424",
    ],
    ab05aebbb82a166df195ca4a8837bd64ba0055e3dd200ecd8d1de812a2751380: [
      "sha256",
      [
        "sha256",
        "225fc5f1f8504b09fe59b30aec4110d0f56bda96640618a861c416c9fcf311e6",
        [
          "sha256",
          "e05b6eb3ff1d6679c66680ee77858b96ca33a50624cdce2edd364058762e0cd6",
          "ab05aebbb82a166df195ca4a8837bd64ba0055e3dd200ecd8d1de812a2751380",
        ],
      ],
      "9c511e7b314bd10b22c1a86c2c01ead815c75350ebf6b2543ca215a3d7c23424",
    ],
    "9c511e7b314bd10b22c1a86c2c01ead815c75350ebf6b2543ca215a3d7c23424": [
      "sha256",
      "c1bedc2ae6eb09bcad78c3315fd81f64f19651c6846f29bca9a9247df06ba7c1",
      "9c511e7b314bd10b22c1a86c2c01ead815c75350ebf6b2543ca215a3d7c23424",
    ],
  },
};

const dictOf5hashes_result = {
  root: "11132fe7a28f11818f992a1e54258b40b7e97f33db1dc3ad745c7130000c0202",
  proofs: {
    "8ac1b16b189a80e79f531ec92e3eaa09aa2c9453001883f5cc2da21497bfe873": [
      "push 8ac1b16b189a80e79f531ec92e3eaa09aa2c9453001883f5cc2da21497bfe873",
      "set hashesGiven",
      "append 203d698fcc30e70f09db1e9079522fbf600a25f06652ce2aa3af2307b15a0d99",
      "sha256",
      "append f1bd244971e0efffa7174a171fdf8b08ccd3e7964240e85ab8f198ddb74f9ed0",
      "sha256",
      "append 9c511e7b314bd10b22c1a86c2c01ead815c75350ebf6b2543ca215a3d7c23424",
      "sha256",
      "set rootCalculated",
    ],
    "203d698fcc30e70f09db1e9079522fbf600a25f06652ce2aa3af2307b15a0d99": [
      "push 203d698fcc30e70f09db1e9079522fbf600a25f06652ce2aa3af2307b15a0d99",
      "set hashesGiven",
      "prepend 8ac1b16b189a80e79f531ec92e3eaa09aa2c9453001883f5cc2da21497bfe873",
      "sha256",
      "append f1bd244971e0efffa7174a171fdf8b08ccd3e7964240e85ab8f198ddb74f9ed0",
      "sha256",
      "append 9c511e7b314bd10b22c1a86c2c01ead815c75350ebf6b2543ca215a3d7c23424",
      "sha256",
      "set rootCalculated",
    ],
    e05b6eb3ff1d6679c66680ee77858b96ca33a50624cdce2edd364058762e0cd6: [
      "push e05b6eb3ff1d6679c66680ee77858b96ca33a50624cdce2edd364058762e0cd6",
      "set hashesGiven",
      "append ab05aebbb82a166df195ca4a8837bd64ba0055e3dd200ecd8d1de812a2751380",
      "sha256",
      "prepend 225fc5f1f8504b09fe59b30aec4110d0f56bda96640618a861c416c9fcf311e6",
      "sha256",
      "append 9c511e7b314bd10b22c1a86c2c01ead815c75350ebf6b2543ca215a3d7c23424",
      "sha256",
      "set rootCalculated",
    ],
    ab05aebbb82a166df195ca4a8837bd64ba0055e3dd200ecd8d1de812a2751380: [
      "push ab05aebbb82a166df195ca4a8837bd64ba0055e3dd200ecd8d1de812a2751380",
      "set hashesGiven",
      "prepend e05b6eb3ff1d6679c66680ee77858b96ca33a50624cdce2edd364058762e0cd6",
      "sha256",
      "prepend 225fc5f1f8504b09fe59b30aec4110d0f56bda96640618a861c416c9fcf311e6",
      "sha256",
      "append 9c511e7b314bd10b22c1a86c2c01ead815c75350ebf6b2543ca215a3d7c23424",
      "sha256",
      "set rootCalculated",
    ],
    "9c511e7b314bd10b22c1a86c2c01ead815c75350ebf6b2543ca215a3d7c23424": [
      "push 9c511e7b314bd10b22c1a86c2c01ead815c75350ebf6b2543ca215a3d7c23424",
      "set hashesGiven",
      "prepend c1bedc2ae6eb09bcad78c3315fd81f64f19651c6846f29bca9a9247df06ba7c1",
      "sha256",
      "set rootCalculated",
    ],
  },
};

const dictOf1hash = {
  root: "8ac1b16b189a80e79f531ec92e3eaa09aa2c9453001883f5cc2da21497bfe873",
  proofs: {
    "8ac1b16b189a80e79f531ec92e3eaa09aa2c9453001883f5cc2da21497bfe873":
      "8ac1b16b189a80e79f531ec92e3eaa09aa2c9453001883f5cc2da21497bfe873",
  },
};

const dictOf1hash_result = {
  root: "8ac1b16b189a80e79f531ec92e3eaa09aa2c9453001883f5cc2da21497bfe873",
  proofs: {
    "8ac1b16b189a80e79f531ec92e3eaa09aa2c9453001883f5cc2da21497bfe873": [
      "push 8ac1b16b189a80e79f531ec92e3eaa09aa2c9453001883f5cc2da21497bfe873",
      "set hashesGiven",
      "set rootCalculated",
    ],
  },
};

module.exports = {
  dictOf5hashes,
  dictOf5hashes_result,
  dictOf1hash,
  dictOf1hash_result,
};
