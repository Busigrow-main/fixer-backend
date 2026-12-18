# Graph Report - fixer-backend  (2026-12-18)

## Corpus Check
- 373 files · ~221,997 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 6, .example 3, .conf 1)

## Summary
- 3658 nodes · 10141 edges · 221 communities (93 shown, 128 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 512 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8fed1ca1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminController
- AuthController
- bookings.service.ts
- @nestjs/mongoose
- email.service.ts
- spare-parts.service.ts
- ShopPartHelpController
- package.json
- AppliancesController
- VisitsService
- .update
- appliance.dto.ts
- BookingsService
- FeedbackController
- technician-schedule.ts
- auth.module.ts
- leads.service.ts
- technician-jobs.controller.ts
- technician-engine.ts
- TechnicianPartRequestsService
- TechnicianPlatformAdminController
- class-validator
- @nestjs/swagger
- admin.controller.ts
- Booking
- CustomerAppliancesService
- CurrentTechnician
- dependencies
- elasticsearch
- TechnicianOnboardingController
- bill-email.service.ts
- PartOrdersService
- .buildQuote
- JobCompletionService
- TechnicianPartRequestsController
- GstBreakdownDto
- TechnicianAuthService
- CasePromiseController
- build-shop-api-docx.py
- scripts
- ApiOperation
- booking.schema.ts
- elasticsearch
- compilerOptions
- AuthService
- checkout.service.ts
- upload-to-cloudinary.ts
- seed-appliances.ts
- fixxer-release.sh
- verify-images.ts
- CartController
- checkout.service.ts
- SparePartsService
- technician-jobs.controller.ts
- cart.schema.ts
- PerformanceSummaryController
- JobCompletionService
- scripts/seed-appliances.js
- seed-5000-parts.js
- customer-booking.helpers.ts
- create-part-order.dto.ts
- wishlist.dto.ts
- JobSheetService
- steps
- erp.service.ts
- shop.module.ts
- scrape-product-images.ts
- WishlistController
- booking.schema.ts
- NotificationsController
- shop.spec.ts
- dotenv
- seed-spare-parts-v2.js
- gst.service.ts
- TechniciansController
- .update
- seed-spare-parts.js
- MoneyService
- paths.ts
- home-data.integration.spec.ts
- PartOrdersController
- app.controller.ts
- TechnicianEngineService
- seed.js
- ref_mongodb
- TechnicianDashboardController
- CartService
- auth.controller.ts
- seed-performance-test-data.ts
- admin.service.ts
- .update
- AddCartItemDto
- VisitsController
- TechnicianSparePartsController
- TechnicianPartRequestOperationDto
- job-sheet-defaults.ts
- ServicesService
- OffersService
- UpdateOrderBillDto
- AdminOffersController
- jest
- fixxer-code.ts
- appliance-types.ts
- SparePartsController
- fix-spare-part-unit-prices.js
- eslint.config.mjs
- erp-scope.spec.ts
- case-promise.service.ts
- part-order.schema.ts
- SettlementsService
- EmailService
- nest-cli.json
- seed-services.js
- seed-appliances.js
- OffersController
- serviceable-pincodes.module.ts
- OnboardingProgressHelper
- InstallationController
- fixxer-autodeploy.sh
- backup-mongo.sh
- deploy.sh
- install-autodeploy.sh
- seed-fresh.sh
- setup-ec2.sh
- UpdateOpsPendingWorkDto
- overrides
- quality-checks.sh
- assertValidCalendarDate
- CustomerServiceHistoryService
- seed-settlement-test-data.ts
- seed-allowed-pincodes.ts
- .generateInvoiceData
- settlement.ts
- BookingsController
- SubmitFeedbackDto
- FeedbackService
- .bulkUpload
- ShopPartHelpQueryDto
- UpdateFeedbackFollowUpDto
- ref_fs
- FeedbackFollowUpQueryDto
- image-urls.ts
- bookings.controller.ts

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 167 edges
2. `mongoose` - 146 edges
3. `@nestjs/mongoose` - 144 edges
4. `BookingsService` - 90 edges
5. `CurrentTechnician` - 62 edges
6. `BookingDocument` - 60 edges
7. `Booking` - 58 edges
8. `AdminController` - 58 edges
9. `Roles()` - 57 edges
10. `@nestjs/swagger` - 54 edges

## Surprising Connections (you probably didn't know these)
- `ErpController` --references--> `Roles()`  [EXTRACTED]
  src/erp/erp.controller.ts → src/auth/decorators/roles.decorator.ts
- `istDayRange()` --calls--> `serviceDayKey()`  [EXTRACTED]
  src/erp/erp.service.ts → src/technician-engine/technician-schedule.ts
- `AdminController` --references--> `Roles()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `TechnicianPlatformAdminController` --references--> `Roles()`  [EXTRACTED]
  src/technician-platform/admin/technician-platform-admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `makeService()` --calls--> `AdminService`  [EXTRACTED]
  src/admin/admin.service.spec.ts → src/admin/admin.service.ts

## Import Cycles
- None detected.

## Communities (221 total, 128 thin omitted)

### Community 0 - "AdminController"
Cohesion: 0.13
Nodes (3): AdminController, parseServiceDay(), toSlot()

### Community 3 - "bookings.service.ts"
Cohesion: 0.08
Nodes (33): mongodb-memory-server, @nestjs/testing, AssignSlotInput, formatSequentialInvoiceNumber(), INVOICE_TEMPLATE_VERSION, invoiceFyCode(), SLOT_END_MINUTES, BookingDocument (+25 more)

### Community 4 - "@nestjs/mongoose"
Cohesion: 0.04
Nodes (42): @nestjs/mongoose, MoneyModule, Receipt, RECEIPT_METHODS, ReceiptSchema, LIVE_JOB_STATUSES, OnboardingAnalyticsService, OtpService (+34 more)

### Community 5 - "email.service.ts"
Cohesion: 0.13
Nodes (17): RFC-2047, @azure/communication-email@^1.1.0, @azure/communication-email, AzureEmailService, buildMimeMessage(), EmailAttachment, EmailMessage, encodeAddress() (+9 more)

### Community 6 - "spare-parts.service.ts"
Cohesion: 0.07
Nodes (32): mongoose, ApplianceSchema, PartOrderSchema, BRANDS, buildAppliances(), buildParts(), CATEGORIES, seed() (+24 more)

### Community 7 - "ShopPartHelpController"
Cohesion: 0.05
Nodes (5): CreateShopPartHelpDto, ShopPartHelpContactDto, QuoteShopPartHelpDto, ShopPartHelpController, ShopPartHelpService

### Community 8 - "package.json"
Cohesion: 0.05
Nodes (56): author, description, devDependencies, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0, mongodb-memory-server@^11.2.0 (+48 more)

### Community 9 - "AppliancesController"
Cohesion: 0.12
Nodes (3): AppliancesController, AppliancesService, ApplianceResponseDto

### Community 10 - "VisitsService"
Cohesion: 0.11
Nodes (4): resolveTechnicianId(), technicianIdQuery(), SparePartUsageDocument, VisitsService

### Community 12 - "appliance.dto.ts"
Cohesion: 0.22
Nodes (16): CatalogApplianceQueryDto, CreateApplianceDto, DESCRIPTION_SECTION_TYPES, DescriptionFeatureDto, DescriptionSectionDto, DescriptionSectionTypeDto, DimensionDto, FilterApplianceDto (+8 more)

### Community 13 - "BookingsService"
Cohesion: 0.07
Nodes (11): BookingAuditContext, BookingsService, getServiceNow(), isTechOccupyingStatus(), describeSlotClash(), formatServiceTime(), isFixxerStaff(), SlotCheck (+3 more)

### Community 15 - "technician-schedule.ts"
Cohesion: 0.09
Nodes (31): BookingSlotShiftScheduler, assertNotInPast(), assertValidSlot(), cascade(), freeSlots(), holdingWindowsSorted(), holdsSlot(), isMovable() (+23 more)

### Community 16 - "auth.module.ts"
Cohesion: 0.11
Nodes (11): bcrypt, @nestjs/jwt, bcrypt, mongoose, UserSchema, EmailOtpSession, EmailOtpSessionDocument, EmailOtpSessionSchema (+3 more)

### Community 17 - "leads.service.ts"
Cohesion: 0.06
Nodes (16): CreateLeadDto, LeadsController, LeadsModule, LeadsService, Lead, LeadDocument, LeadSchema, LeadStatus (+8 more)

### Community 18 - "technician-jobs.controller.ts"
Cohesion: 0.22
Nodes (5): PaymentMethodDto, CurrentUser, RequireActiveTechnician(), REQUIRE_ACTIVE_KEY, TechnicianGuard

### Community 19 - "technician-engine.ts"
Cohesion: 0.11
Nodes (34): activeJobQuery(), assertAssignableTechnician(), assertAssignmentAccepted(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanAcceptAssignment(), assertCanClaimJob() (+26 more)

### Community 22 - "class-validator"
Cohesion: 0.18
Nodes (6): class-transformer, class-validator, FEEDBACK_ELIGIBLE_STATUSES, FEEDBACK_FOLLOW_UP_STATUSES, FeedbackFollowUp, FeedbackFollowUpDocument

### Community 23 - "@nestjs/swagger"
Cohesion: 0.26
Nodes (8): @nestjs/common, @nestjs/passport, @nestjs/swagger, Roles(), ROLES_KEY, RolesGuard, JWT_AUTH, CreateOfferDto

### Community 24 - "admin.controller.ts"
Cohesion: 0.13
Nodes (26): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+18 more)

### Community 25 - "Booking"
Cohesion: 0.05
Nodes (47): AdminModule, AppModule, AppliancesModule, AuthModule, BookingsModule, Booking, CustomerAppliancesModule, CustomerAppliance (+39 more)

### Community 26 - "CustomerAppliancesService"
Cohesion: 0.12
Nodes (3): AdminApplianceMappingsController, CustomerAppliancesController, CustomerAppliancesService

### Community 28 - "dependencies"
Cohesion: 0.05
Nodes (37): dependencies, axios@^1.16.1, bcrypt@^6.0.0, class-transformer@^0.5.1, class-validator@^0.15.1, cloudinary@^2.10.0, csv-parser@^3.2.0, @elastic/elasticsearch@^9.3.4 (+29 more)

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 32 - "bill-email.service.ts"
Cohesion: 0.11
Nodes (20): BillEmailService, EmailPreviewController, buildInvoicePdf(), inr(), InvoicePdfInput, partWarrantyNote(), appBase(), BookingMailInput (+12 more)

### Community 33 - "PartOrdersService"
Cohesion: 0.12
Nodes (6): ApplianceDocument, isShopInvoicePosted(), isShopOrderCancellable(), PartOrdersService, PartOrder, PartOrderDocument

### Community 34 - ".buildQuote"
Cohesion: 0.08
Nodes (5): CheckoutController, CheckoutService, CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto

### Community 37 - "GstBreakdownDto"
Cohesion: 0.12
Nodes (4): GstController, GstBreakdownDto, GstExtractDto, GstLineDto

### Community 39 - "CasePromiseController"
Cohesion: 0.07
Nodes (8): branchFilter(), BranchScopedRequest, CasePromiseController, CasePromiseService, ErpController, ErpService, istDayRange(), JobPaymentAdminController

### Community 40 - "build-shop-api-docx.py"
Cohesion: 0.16
Nodes (18): add_bottom_border(), add_code_block(), add_footer(), add_html_table(), add_method_heading(), add_rich_paragraph(), walk(), configure_styles() (+10 more)

### Community 41 - "scripts"
Cohesion: 0.06
Nodes (31): scripts, ac:merge, ac:pipeline, ac:scrape, ac:seed, ac:upload, ac:verify, build (+23 more)

### Community 43 - "booking.schema.ts"
Cohesion: 0.13
Nodes (24): AdditionalCharge, AdditionalChargeSchema, AddressData, AddressDataSchema, BOOKING_CHANGE_ACTOR_ROLES, BookingChangeHistoryEntry, BookingChangeHistoryEntrySchema, GpsLocation (+16 more)

### Community 44 - "elasticsearch"
Cohesion: 0.09
Nodes (25): container_name, driver, environment, healthcheck, image, ports, volumes, interval (+17 more)

### Community 45 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, esModuleInterop (+16 more)

### Community 46 - "AuthService"
Cohesion: 0.16
Nodes (3): AuthService, isDuplicateKey(), UsersService

### Community 47 - "checkout.service.ts"
Cohesion: 0.21
Nodes (14): InstallationOption, applianceToShopCard(), applyDiscount(), DELIVERY_CHARGE_RUPEES, discountPercent(), formatBrand(), INSTALLATION_CHARGES, money() (+6 more)

### Community 48 - "upload-to-cloudinary.ts"
Cohesion: 0.14
Nodes (18): SEED_JSON, buildSkuIndex(), loadSeedProducts(), AcStockType, AcStockUploadFile, AcStockUploadItem, CloudinaryManifest, CloudinarySkuManifest (+10 more)

### Community 49 - "seed-appliances.ts"
Cohesion: 0.06
Nodes (41): Appliance, DESCRIPTION_SECTION_TYPES, DescriptionFeature, DescriptionSection, DescriptionSectionType, DimensionSpec, Highlight, PerformanceSpecs (+33 more)

### Community 50 - "fixxer-release.sh"
Cohesion: 0.22
Nodes (21): build_release(), current_release(), data_services(), deploy_app(), die(), HEALTH, health_check(), list_app() (+13 more)

### Community 51 - "verify-images.ts"
Cohesion: 0.12
Nodes (21): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), validateImageFile(), buildVerifyReport() (+13 more)

### Community 53 - "checkout.service.ts"
Cohesion: 0.15
Nodes (8): InstallationService, ShopWishlist, ShopWishlistDocument, ShopWishlistItem, ShopWishlistItemSchema, ShopWishlistSchema, ShopProductType, WishlistService

### Community 54 - "SparePartsService"
Cohesion: 0.07
Nodes (8): @nestjs/elasticsearch@^11.1.0, @nestjs/elasticsearch, SearchModule, PARTS_INDEX, SearchService, ShopPartHelpRequestDocument, literalSearchRegex(), SparePartsService

### Community 55 - "technician-jobs.controller.ts"
Cohesion: 0.08
Nodes (10): paymentWebhookSecret(), webhookSecretMatches(), JobCompletionBodyDto, MapSerialDto, OnboardingCallDto, OnboardingEventDto, ReturnInventoryPartDto, UploadVerificationDocumentDto (+2 more)

### Community 56 - "cart.schema.ts"
Cohesion: 0.33
Nodes (6): ShopCart, ShopCartCoupon, ShopCartCouponSchema, ShopCartItem, ShopCartItemSchema, ShopCartSchema

### Community 57 - "PerformanceSummaryController"
Cohesion: 0.06
Nodes (12): @nestjs/schedule@^6.1.3, @nestjs/schedule, PerformanceSummaryController, PerformanceSummaryQueryDto, PerformanceSummaryScheduler, businessDateFromInstant(), isDuplicateKeyError(), parseBusinessDate() (+4 more)

### Community 59 - "scripts/seed-appliances.js"
Cohesion: 0.20
Nodes (15): buildDescription(), envPath, fs, buildHighlights(), buildProduct(), calcPrice(), main(), parseTon() (+7 more)

### Community 60 - "seed-5000-parts.js"
Cohesion: 0.14
Nodes (19): APPLIANCE_TYPES, BRANDS, COMMON_PART_CATEGORIES, generateDescription(), generateName(), generatePartNumber(), generatePrice(), generateSKU() (+11 more)

### Community 61 - "customer-booking.helpers.ts"
Cohesion: 0.16
Nodes (13): AWAITING_ASSIGNMENT, buildCustomerPricingSummary(), CUSTOMER_STATUS_STEPS, CustomerPricingSummary, CustomerStatusTone, CustomerStatusView, getCustomerStatusView(), pickUpcomingVisitSchedule() (+5 more)

### Community 62 - "create-part-order.dto.ts"
Cohesion: 0.13
Nodes (8): plainText(), sanitizeContact(), ApplianceOrderItemDto, ContactDataDto, CreatePartOrderDto, OrderItemDto, CUSTOMER_CANCELLABLE, USER_PUBLIC_POPULATE

### Community 63 - "wishlist.dto.ts"
Cohesion: 0.27
Nodes (4): AddWishlistItemDto, SoftWishlistSnapshotDto, WishlistItemIdParams, WishlistItemRefDto

### Community 65 - "steps"
Cohesion: 0.09
Nodes (22): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+14 more)

### Community 66 - "erp.service.ts"
Cohesion: 0.06
Nodes (52): supertest, CasePromiseModule, CasePromise, CasePromiseDocument, CasePromiseSchema, FeedbackDocument, FeedbackSchema, PerformanceSummaryModule (+44 more)

### Community 67 - "shop.module.ts"
Cohesion: 0.11
Nodes (8): SHOP_SETTINGS_KEY, ShopSettings, ShopSettingsDocument, ShopSettingsSchema, ShopController, ShopMaintenanceGuard, ShopService, ShopSettingsService

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.20
Nodes (18): downloadImage(), extFromUrl(), IMAGE_EXT, isImageFile(), listImageFiles(), normalizeImageUrl(), sleep(), skuImageDir() (+10 more)

### Community 70 - "booking.schema.ts"
Cohesion: 0.06
Nodes (11): UpdateOpsSettingsDto, OpsController, OpsQueueScheduler, formatAge(), OpsQueueService, OpsSettingsService, OpsThresholds, DEFAULT_OPS_THRESHOLDS (+3 more)

### Community 72 - "shop.spec.ts"
Cohesion: 0.10
Nodes (3): CreateServiceablePincodeDto, UpdateServiceablePincodeDto, ServiceablePincode

### Community 73 - "dotenv"
Cohesion: 0.17
Nodes (4): dotenv@^17.4.2, serviceablePincodes, dotenv, NON_OCCUPYING

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 75 - "gst.service.ts"
Cohesion: 0.19
Nodes (18): applyExclusiveTax(), breakdownInvoice(), breakdownLine(), extractInclusiveTax(), roundMoney(), splitTaxComponents(), FIXXER_AC_SERVICE_SAC, FIXXER_SERVICE_GST_PERCENT (+10 more)

### Community 77 - ".update"
Cohesion: 0.11
Nodes (3): buildProfile(), TechnicianProfileController, TechnicianProfileService

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 80 - "paths.ts"
Cohesion: 0.16
Nodes (27): getArg(), getArgNumber(), parseArgs(), ENV_PATH, IMAGES_ROOT, MANIFEST_JSON, PIPELINE_ROOT, STOCK_UPLOAD_JSON (+19 more)

### Community 81 - "home-data.integration.spec.ts"
Cohesion: 0.18
Nodes (10): OffersModule, OfferInput, Offer, OFFER_AUDIENCES, OFFER_THEMES, OfferAudience, OfferDocument, OfferSchema (+2 more)

### Community 84 - "TechnicianEngineService"
Cohesion: 0.08
Nodes (7): liveJobQuery(), TechnicianEngineService, toHttp(), buildJobsService(), buildService(), presentTechnicianBooking(), TechnicianJobsService

### Community 85 - "seed.js"
Cohesion: 0.17
Nodes (14): exceljs@^4.4.0, exceljs, cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs (+6 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.12
Nodes (11): client, main(), { MongoClient }, windowForBusinessDate(), client, main(), { MongoClient }, windowForBusinessDate() (+3 more)

### Community 88 - "CartService"
Cohesion: 0.24
Nodes (3): cartLineId(), CartService, ShopCartDocument

### Community 89 - "auth.controller.ts"
Cohesion: 0.28
Nodes (8): AuthTokenResponseDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto, SendEmailOtpDto, VerifyEmailOtpDto, QuickLoginRateLimitGuard

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

### Community 93 - "AddCartItemDto"
Cohesion: 0.27
Nodes (3): AddCartItemDto, ApplyCouponDto, UpdateCartItemDto

### Community 96 - "TechnicianPartRequestOperationDto"
Cohesion: 0.25
Nodes (8): CashReceiptDto, AdminCreatePartRequestDto, CreateTechnicianPartRequestDto, TechnicianPartRequestListQueryDto, TechnicianPartRequestOperationDto, TechnicianPartRequestReasonDto, TechnicianPartRequestReturnDto, TECHNICIAN_PART_REQUEST_STATUSES

### Community 97 - "job-sheet-defaults.ts"
Cohesion: 0.27
Nodes (9): addMonths(), blank(), buildJobSheetDefaults(), formatDate(), isGeneratedWarrantyDesc(), JobSheetPart, partLabel(), partsFromVisits() (+1 more)

### Community 100 - "UpdateOrderBillDto"
Cohesion: 0.24
Nodes (3): BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 103 - "fixxer-code.ts"
Cohesion: 0.09
Nodes (20): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditField, BookingChangeEventInput, buildChangeEvent(), normalizeAuditValue(), omitTechnicianForbiddenBookingFields(), TECHNICIAN_OMIT_BOOKING_FIELDS (+12 more)

### Community 104 - "appliance-types.ts"
Cohesion: 0.40
Nodes (5): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory()

### Community 105 - "SparePartsController"
Cohesion: 0.09
Nodes (3): CreateSparePartDto, SparePartsQueryDto, SparePartsController

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 108 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^17.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 109 - "erp-scope.spec.ts"
Cohesion: 0.17
Nodes (6): @nestjs/core, BRANCH_SCOPE_KEY, BranchScopeGuard, assertFixxerCodeConfigured(), setupSwagger(), bootstrap()

### Community 110 - "case-promise.service.ts"
Cohesion: 0.44
Nodes (7): CasePromiseQueryDto, CreateCasePromiseDto, UpdateCasePromiseDto, CASE_PROMISE_STATUSES, CASE_PROMISE_TYPES, CasePromiseStatus, CasePromiseType

### Community 112 - "part-order.schema.ts"
Cohesion: 0.26
Nodes (10): ApplianceOrderItem, ApplianceOrderItemSchema, BillLineItem, BillLineItemSchema, InvoiceSoldBy, InvoiceSoldBySchema, OrderInvoiceData, OrderInvoiceDataSchema (+2 more)

### Community 113 - "SettlementsService"
Cohesion: 0.06
Nodes (27): SettlementReconciliationStatus, DISPUTED, MATCHED, PENDING, SettlementStatus, APPROVED, CANCELLED, PAID (+19 more)

### Community 115 - "nest-cli.json"
Cohesion: 0.29
Nodes (6): collection, compilerOptions, deleteOutDir, plugins, $schema, sourceRoot

### Community 117 - "seed-services.js"
Cohesion: 0.29
Nodes (5): mongoose, Service, SERVICES_DATA, ServiceSchema, SubCategorySchema

### Community 118 - "seed-appliances.js"
Cohesion: 0.33
Nodes (4): Appliance, applianceSchema, godrejACs, mongoose

### Community 138 - "overrides"
Cohesion: 0.50
Nodes (4): overrides, mongodb, multer, proxy-addr

### Community 139 - "quality-checks.sh"
Cohesion: 0.53
Nodes (8): changed(), check_commits(), check_format(), check_secrets(), check_tests_hint(), fail(), quality-checks.sh script, warn()

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.36
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 158 - ".generateInvoiceData"
Cohesion: 0.18
Nodes (11): allocateGrossDiscount(), findStateInAddressText(), FIXXER_SUPPLIER_STATE, GstCaller, inclusiveInvoiceBreakdown(), InclusiveInvoiceLineInput, INDIAN_STATES, InvoiceClassificationType (+3 more)

### Community 160 - "settlement.ts"
Cohesion: 0.06
Nodes (30): adapt(), rootParentId(), usagesForBooking(), idStr(), isOidHex(), isPaidBooking(), isWarrantyClaim(), originalCoveredAt() (+22 more)

### Community 179 - "ref_fs"
Cohesion: 0.38
Nodes (5): main(), MappingEntry, parseArgs(), PlanRow, validateEntry()

### Community 182 - "image-urls.ts"
Cohesion: 0.60
Nodes (5): filterAndRankImageUrls(), imageContentKey(), isProductImageUrl(), isRejectedImageUrl(), upscaleMarketplaceImageUrl()

### Community 200 - "bookings.controller.ts"
Cohesion: 0.43
Nodes (3): BookingAddressDto, BookingProductDetailsDto, CreateBookingDto

## Knowledge Gaps
- **34 isolated node(s):** `DISPUTED`, `MATCHED`, `PENDING`, `FIXXER_LOCKED`, `CONTACTED` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1114 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **128 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/swagger` to `bookings.service.ts`, `@nestjs/mongoose`, `email.service.ts`, `spare-parts.service.ts`, `package.json`, `VisitsService`, `appliance.dto.ts`, `assertValidCalendarDate`, `technician-schedule.ts`, `auth.module.ts`, `leads.service.ts`, `technician-jobs.controller.ts`, `technician-engine.ts`, `class-validator`, `admin.controller.ts`, `Booking`, `dependencies`, `bill-email.service.ts`, `GstBreakdownDto`, `checkout.service.ts`, `SparePartsService`, `technician-jobs.controller.ts`, `PerformanceSummaryController`, `create-part-order.dto.ts`, `erp.service.ts`, `shop.module.ts`, `booking.schema.ts`, `bookings.controller.ts`, `home-data.integration.spec.ts`, `app.controller.ts`, `TechnicianEngineService`, `auth.controller.ts`, `admin.service.ts`, `erp-scope.spec.ts`, `case-promise.service.ts`, `serviceable-pincodes.module.ts`?**
  _High betweenness centrality (0.162) - this node is a cross-community bridge._
- **What connects `DISPUTED`, `MATCHED`, `PENDING` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `AdminController` be split into smaller, more focused modules?**
  _Cohesion score 0.13445378151260504 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `spare-parts.service.ts` to `bookings.service.ts`, `@nestjs/mongoose`, `package.json`, `VisitsService`, `appliance.dto.ts`, `technician-schedule.ts`, `auth.module.ts`, `leads.service.ts`, `seed-allowed-pincodes.ts`, `class-validator`, `Booking`, `dependencies`, `bill-email.service.ts`, `settlement.ts`, `booking.schema.ts`, `checkout.service.ts`, `seed-appliances.ts`, `checkout.service.ts`, `cart.schema.ts`, `seed-5000-parts.js`, `create-part-order.dto.ts`, `erp.service.ts`, `shop.module.ts`, `booking.schema.ts`, `dotenv`, `seed-spare-parts-v2.js`, `seed-spare-parts.js`, `home-data.integration.spec.ts`, `TechnicianEngineService`, `seed.js`, `fixxer-code.ts`, `fix-spare-part-unit-prices.js`, `erp-scope.spec.ts`, `case-promise.service.ts`, `part-order.schema.ts`, `seed-services.js`, `seed-appliances.js`, `serviceable-pincodes.module.ts`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Should `bookings.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07868714496107722 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `@nestjs/mongoose` to `bookings.service.ts`, `spare-parts.service.ts`, `package.json`, `VisitsService`, `appliance.dto.ts`, `technician-schedule.ts`, `auth.module.ts`, `leads.service.ts`, `class-validator`, `@nestjs/swagger`, `Booking`, `dependencies`, `bill-email.service.ts`, `booking.schema.ts`, `checkout.service.ts`, `seed-appliances.ts`, `checkout.service.ts`, `cart.schema.ts`, `create-part-order.dto.ts`, `erp.service.ts`, `shop.module.ts`, `booking.schema.ts`, `home-data.integration.spec.ts`, `case-promise.service.ts`, `part-order.schema.ts`, `serviceable-pincodes.module.ts`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `@nestjs/mongoose` be split into smaller, more focused modules?**
  _Cohesion score 0.035452485672397706 - nodes in this community are weakly interconnected._