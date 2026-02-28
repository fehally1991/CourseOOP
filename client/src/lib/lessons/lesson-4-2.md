# Lesson 2: Building and NuGet Packages

## Learning Objectives

After completing this lesson, you will understand:

- How the C# build process works

- Project structure and organization
- NuGet packages and dependency management
- How to install and manage packages
- Creating your own NuGet packages
- Build configurations and release vs. debug builds

---

## Part 1: The Conceptual Foundation (Theory - 60%)

### What it is

This lesson focuses on professional engineering practices: debugging, tooling, packaging, structure, and habits that make your code maintainable.

### Why it matters

Because the difference between a script and a product is not only code—it is the ability to diagnose, evolve, and ship safely.

### When to use it (and when not to)

Use these practices from day one. Retrofitting quality later is expensive.

### Where you will see it in real systems

Every production environment: versioning, logs, reproducible builds, and clean architecture boundaries.

### How it works (mental model)

You build feedback loops: tests, debugging, profiling, and clean layering so changes are controlled and measurable.

### The Build Process

**Building** is the process of converting your C# source code into executable binaries. The process involves:

1. **Compilation**: C# code → Intermediate Language (IL)

2. **Linking**: Combine IL with references
3. **Packaging**: Create executable or DLL

```
YourCode.cs
    ↓
[C# Compiler]

    ↓
YourCode.dll (Intermediate Language)
    ↓
[.NET Runtime]
    ↓
Machine Code (when executed)
```

### Project Structure

A typical C# project has this structure:

```
ProjectManager/
├── ProjectManager.csproj       (Project file)
├── bin/                        (Build output)
│   ├── Debug/
│   │   └── ProjectManager.dll
│   └── Release/
│       └── ProjectManager.dll
├── obj/                        (Intermediate files)
├── src/
│   ├── Models/
│   │   ├── Project.cs
│   │   └── Employee.cs
│   ├── Services/
│   │   └── ProjectService.cs
│   └── Program.cs
└── packages/                   (NuGet dependencies)
```

### The Project File (.csproj)

The `.csproj` file defines your project:

```xml
<Project Sdk="Microsoft.NET.Sdk.WindowsDesktop">
  <PropertyGroup>
    <OutputType>WinExe</OutputType>
    <TargetFramework>net8.0-windows</TargetFramework>
    <UseWindowsForms>true</UseWindowsForms>
    <LangVersion>latest</LangVersion>
  </PropertyGroup>

  <ItemGroup>
    <PackageReference Include="Newtonsoft.Json" Version="13.0.3" />
  </ItemGroup>
</Project>
```

Key elements:

| Element | Purpose |
|---------|---------|
| `OutputType` | WinExe (app), Exe (console), Library (DLL) |
| `TargetFramework` | .NET version (net8.0, net6.0, etc.) |
| `PackageReference` | External NuGet package |
| `ItemGroup` | Group of files or references |

### Build Configurations

**Debug Build**: For development

```xml
<PropertyGroup Condition="'$(Configuration)|$(Platform)'=='Debug|AnyCPU'">
  <DebugSymbols>true</DebugSymbols>
  <DebugType>full</DebugType>
  <Optimize>false</Optimize>
</PropertyGroup>
```

Characteristics:
- Includes debug symbols (for debugger)
- No optimization (easier to debug)
- Larger file size
- Slower execution

**Release Build**: For production

```xml
<PropertyGroup Condition="'$(Configuration)|$(Platform)'=='Release|AnyCPU'">
  <DebugType>pdbonly</DebugType>
  <Optimize>true</Optimize>
  <DebugSymbols>false</DebugSymbols>
</PropertyGroup>
```

Characteristics:
- No debug symbols
- Optimized for performance
- Smaller file size
- Faster execution

### NuGet Packages

**NuGet** is the package manager for .NET. It lets you:

- Install libraries from nuget.org
- Manage versions and dependencies
- Share your own packages

A package is a collection of compiled code and metadata:

```
Newtonsoft.Json/
├── lib/
│   ├── net6.0/
│   │   └── Newtonsoft.Json.dll
│   └── net8.0/
│       └── Newtonsoft.Json.dll
├── package.nuspec           (Package metadata)
└── README.md
```

### Installing NuGet Packages

**Via Package Manager Console**:

```powershell
Install-Package Newtonsoft.Json
Install-Package EntityFramework -Version 6.4.4
```

**Via NuGet Package Manager UI**:

1. Right-click project → Manage NuGet Packages
2. Search for package
3. Click Install
4. Accept license

**Via .csproj file**:

```xml
<ItemGroup>
  <PackageReference Include="Newtonsoft.Json" Version="13.0.3" />
  <PackageReference Include="EntityFramework" Version="6.4.4" />
</ItemGroup>
```

### Dependency Management

Packages can depend on other packages:

```
Your Project
├── Newtonsoft.Json 13.0.3
│   └── (no dependencies)
├── EntityFramework 6.4.4
│   └── Depends on: EntityFramework.SqlServer 6.4.4
└── AutoMapper 12.0.0
    └── Depends on: System.Reflection.Emit.Lightweight
```

NuGet automatically resolves dependencies.

### Version Management

Semantic Versioning: `Major.Minor.Patch`

- **Major**: Breaking changes
- **Minor**: New features, backward compatible
- **Patch**: Bug fixes

Examples:

```
1.0.0 → 1.0.1 (patch: bug fix)
1.0.0 → 1.1.0 (minor: new feature)
1.0.0 → 2.0.0 (major: breaking change)
```

### Creating Your Own Package

To share code as a NuGet package:

1. Create a class library project
2. Add metadata to .csproj
3. Build in Release mode
4. Pack the project
5. Upload to nuget.org

Example .csproj for packaging:

```xml
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <TargetFramework>net8.0</TargetFramework>
    <PackageId>ProjectManager.Core</PackageId>
    <Version>1.0.0</Version>
    <Authors>Your Name</Authors>
    <Description>Project management library</Description>
    <PackageProjectUrl>https://github.com/yourname/projectmanager</PackageProjectUrl>
  </PropertyGroup>
</Project>
```

### Build Errors vs. Runtime Errors

**Compile-time errors**: Caught during build

```csharp
int x = "hello";  // Type mismatch - build error
```

**Runtime errors**: Occur when running

```csharp
int[] arr = new int[5];
int value = arr[10];  // IndexOutOfRangeException - runtime error
```

---

## Part 2: Building and Packaging in Practice (Practice - 40%)

### Building Your Project

**From Visual Studio**:

1. Build → Build Solution (Ctrl+Shift+B)
2. Check Output window for errors
3. Binaries appear in bin/Debug or bin/Release

**From Command Line**:

```bash
dotnet build                    # Debug build

dotnet build -c Release         # Release build

dotnet build --no-restore       # Skip restoring packages

```

### Project Structure for Project Manager

```
ProjectManager/
├── ProjectManager.csproj
├── src/
│   ├── Models/
│   │   ├── Project.cs
│   │   ├── Employee.cs
│   │   └── ProjectStatus.cs
│   ├── Services/
│   │   ├── ProjectService.cs
│   │   ├── EmployeeService.cs
│   │   └── BudgetCalculator.cs
│   ├── Data/
│   │   ├── ProjectRepository.cs
│   │   └── EmployeeRepository.cs
│   ├── UI/
│   │   ├── ProjectForm.cs
│   │   └── EmployeeForm.cs
│   └── Program.cs
├── bin/
│   ├── Debug/
│   │   └── ProjectManager.exe
│   └── Release/
│       └── ProjectManager.exe
└── packages/
    └── (NuGet packages)
```

### Managing Dependencies

```xml
<ItemGroup>
  <!-- Data access -->
  <PackageReference Include="EntityFramework" Version="6.4.4" />
  
  <!-- JSON serialization -->
  <PackageReference Include="Newtonsoft.Json" Version="13.0.3" />
  
  <!-- Logging -->
  <PackageReference Include="Serilog" Version="3.0.1" />
  
  <!-- Dependency injection -->
  <PackageReference Include="Microsoft.Extensions.DependencyInjection" Version="8.0.0" />
</ItemGroup>
```

### Using NuGet Packages

```csharp
// Using Newtonsoft.Json
using Newtonsoft.Json;

public class ProjectSerializer
{
    public string SerializeProject(Project project)
    {
        return JsonConvert.SerializeObject(project, Formatting.Indented);
    }
    
    public Project DeserializeProject(string json)
    {
        return JsonConvert.DeserializeObject<Project>(json);
    }
}
```

### Building for Release

```bash
# Build in Release mode

dotnet build -c Release

# Output is optimized and ready for distribution

# Located in: bin/Release/net8.0/ProjectManager.exe

```

### Real Project Connection

In the Engineering Project Manager:

1. **Organize code**: Models, Services, Data, UI folders
2. **Manage dependencies**: Use NuGet for common libraries
3. **Build for deployment**: Release build for production
4. **Version your code**: Use semantic versioning
5. **Package for sharing**: Create NuGet package if needed

---

## Key Takeaways

1. **Build process**: C# → IL → Machine Code

2. **Project structure**: Organize code logically
3. **Build configurations**: Debug for development, Release for production
4. **NuGet packages**: Manage dependencies easily
5. **Version management**: Use semantic versioning
6. **Packaging**: Share code as NuGet packages

---

## Next Steps

In the next lesson, you'll learn about **Performance Profiling and Optimization**—how to make your applications faster and more efficient.
