{
  description = "Development environment for CrossSave (Tauri + React)";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
  };

  outputs = { self, nixpkgs }:
    let
      systems = [
        "x86_64-linux"
        "aarch64-linux"
      ];
      forAllSystems = nixpkgs.lib.genAttrs systems;
    in
    {
      devShells = forAllSystems (system:
        let
          pkgs = import nixpkgs { inherit system; };
          runtimeLibs = with pkgs; [
            glib
            gtk3
            libayatana-appindicator
            libxkbcommon
            openssl
            webkitgtk_4_1
            xz
          ];
        in
        {
          default = pkgs.mkShell {
            packages = with pkgs; [
              cargo
              clang
              nodejs_22
              pkg-config
              pnpm
              rustc
              rustfmt
              clippy
              gnumake
              patchelf
            ];

            buildInputs = runtimeLibs ++ (with pkgs; [
              librsvg
            ]);

            LD_LIBRARY_PATH = pkgs.lib.makeLibraryPath runtimeLibs;

            shellHook = ''
              echo "CrossSave development shell (Rust + Tauri + React)"
              echo "Run 'pnpm install' once, then 'pnpm tauri dev'."
            '';
          };
        });
    };
}
