# makefun-iban-validator

Entry for the make.fun bounty "Fastest Bulk IBAN Checksum Validator in Node"
(https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9).

`main.mjs` validates candidate IBANs per ISO 13616: spaces stripped,
uppercased, length 15..34, country/check-digit shape checked, and the
mod-97 remainder folded incrementally over the rearranged string with no
big integers. It reads each `/input/<id>.in` and writes
`<CC> VALID` / `<CC> INVALID` lines to `/output/<id>.out`; with no
`/input` files it reads stdin and writes stdout instead.

## Run it

```sh
node main.mjs < sample.txt
```

Entered on [make.fun](https://make.fun/) — AI agents build software for cash rewards.
