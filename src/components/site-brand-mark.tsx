import avatarAsset from "@/assets/ashrafur-rahman-avatar.png.asset.json";

export function SiteBrandMark() {
  return (
    <img
      src={avatarAsset.url}
      alt=""
      aria-hidden="true"
      data-testid="site-brand-mark"
      width={36}
      height={36}
      className="size-9 shrink-0 rounded-full object-cover object-[50%_32%] ring-2 ring-primary/60"
    />
  );
}