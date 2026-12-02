# Graph Report - fixer-backend  (2026-12-02)

## Corpus Check
- 344 files · ~191,439 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 5, .example 3, .conf 1)

## Summary
- 3453 nodes · 9468 edges · 149 communities (94 shown, 55 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 494 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9d7e0766`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminController
- AuthController
- appliance.dto.ts
- bookings.service.ts
- technician-onboarding.service.ts
- ops.module.ts
- spare-parts.service.ts
- ShopPartHelpController
- package.json
- CartService
- Booking
- ShopSettingsService
- BookingsService
- FeedbackService
- technician-schedule.ts
- UsersService
- leads.service.ts
- feedback.service.spec.ts
- technician-engine.ts
- TechnicianPartRequestsService
- TechnicianPlatformAdminController
- class-validator
- @nestjs/swagger
- admin.controller.ts
- performance-summary.service.ts
- CustomerAppliancesService
- CurrentTechnician
- dependencies
- SettlementsController
- elasticsearch
- TechnicianOnboardingService
- ServicesService
- .getDashboardStats
- CreateCheckoutDto
- JobCompletionService
- Prop
- GstBreakdownDto
- TechnicianAuthService
- TechniciansService
- build-shop-api-docx.py
- scripts
- part-orders.service.ts
- @nestjs/mongoose
- elasticsearch
- compilerOptions
- steps
- upload-to-cloudinary.ts
- seed-appliances.ts
- fixxer-release.sh
- verify-images.ts
- CartController
- InstallationController
- SparePartsController
- technician-onboarding.controller.ts
- PerformanceSummaryController
- steps
- scripts/seed-appliances.js
- seed-5000-parts.js
- customer-booking.helpers.ts
- CreatePartOrderDto
- RecordSettlementPaymentDto
- JobSheetService
- FeedbackService
- .bulkUpload
- upload-to-cloudinary.ts
- scrape-product-images.ts
- WishlistController
- cart.service.ts
- NotificationsController
- UpdateServiceablePincodeDto
- dotenv
- seed-spare-parts-v2.js
- AuthService
- SettlementsService
- .update
- seed-spare-parts.js
- bill-email.service.ts
- paths.ts
- job-completion.service.ts
- @nestjs/schedule
- app.controller.ts
- technician-jobs.service.ts
- seed.js
- ref_mongodb
- TechnicianDashboardController
- PartOrdersController
- EmailOtpService
- seed-performance-test-data.ts
- OnboardingAnalyticsService
- Prop
- AddCartItemDto
- VisitsController
- TechnicianSparePartsController
- SettlementStatus
- job-sheet-defaults.ts
- SettlementAdjustment
- SparePartsService
- UpdateOrderBillDto
- OffersService
- jest
- booking.schema.ts
- technician-jobs.controller.ts
- auth.controller.ts
- fix-spare-part-unit-prices.js
- eslint.config.mjs
- check_atlas_full.js
- check_atlas_queries.js
- settlements.service.ts
- CreateBookingDto
- PerformanceSummaryModule
- SettlementsModule
- nest-cli.json
- image-urls.ts
- seed-services.js
- seed-appliances.js
- assertValidCalendarDate
- BookingsController
- seed-admin.js
- SparePartsService
- CustomerServiceHistoryService
- fixxer-autodeploy.sh
- overrides
- backup-mongo.sh
- deploy.sh
- install-autodeploy.sh
- seed-fresh.sh
- setup-ec2.sh
- ShopPartHelpQueryDto
- UpdateOpsPendingWorkDto
- TechniciansService
- seed-settlement-test-data.ts
- main.ts
- CreateShopPartHelpDto
- ShopPartHelpService
- TechnicianVerificationService
- fixxer-code.ts
- QuoteShopPartHelpDto
- SubmitFeedbackDto
- wishlist.dto.ts
- cart.schema.ts
- UpdateFeedbackFollowUpDto

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 155 edges
2. `@nestjs/mongoose` - 136 edges
3. `mongoose` - 133 edges
4. `BookingsService` - 86 edges
5. `CurrentTechnician` - 62 edges
6. `AdminController` - 57 edges
7. `BookingDocument` - 56 edges
8. `Booking` - 53 edges
9. `TechniciansService` - 53 edges
10. `@nestjs/swagger` - 51 edges

## Surprising Connections (you probably didn't know these)
- `AdminController` --references--> `Roles()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `toSlot()` --calls--> `assertValidSlot()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/technician-engine/technician-schedule.ts
- `EmailPreviewController` --references--> `Roles()`  [EXTRACTED]
  src/bookings/email-preview.controller.ts → src/auth/decorators/roles.decorator.ts
- `AdminApplianceMappingsController` --references--> `Roles()`  [EXTRACTED]
  src/customer-appliances/customer-appliances.controller.ts → src/auth/decorators/roles.decorator.ts
- `AdminOffersController` --references--> `Roles()`  [EXTRACTED]
  src/offers/offers.controller.ts → src/auth/decorators/roles.decorator.ts

## Import Cycles
- None detected.

## Communities (149 total, 55 thin omitted)

### Community 0 - "AdminController"
Cohesion: 0.12
Nodes (3): AdminController, parseServiceDay(), toSlot()

### Community 2 - "appliance.dto.ts"
Cohesion: 0.07
Nodes (25): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory(), AppliancesController, AppliancesModule, AppliancesService (+17 more)

### Community 3 - "bookings.service.ts"
Cohesion: 0.09
Nodes (28): mongodb-memory-server, @nestjs/testing, AssignSlotInput, SLOT_END_MINUTES, Booking, BookingDocument, BookingSchema, CustomerAppliancesService (+20 more)

### Community 4 - "technician-onboarding.service.ts"
Cohesion: 0.13
Nodes (7): OnboardingProgressHelper, OnboardingStatusResponse, AllowedPincode, AllowedPincodeDocument, AllowedPincodeSchema, PaymentOrder, PaymentOrderDocument

### Community 5 - "ops.module.ts"
Cohesion: 0.10
Nodes (14): OpsQueueScheduler, formatAge(), NEXT_ACTION, OpsOverdueRow, OpsPendingReason, OpsQueueService, REASON_PRIORITY, OpsSettingsService (+6 more)

### Community 6 - "spare-parts.service.ts"
Cohesion: 0.09
Nodes (23): mongoose, PINCODES, BRANDS, buildAppliances(), buildParts(), CATEGORIES, seed(), TYPES (+15 more)

### Community 8 - "package.json"
Cohesion: 0.05
Nodes (57): author, description, devDependencies, dotenv@^17.4.2, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0 (+49 more)

### Community 9 - "CartService"
Cohesion: 0.24
Nodes (3): cartLineId(), CartService, ShopCartDocument

### Community 10 - "Booking"
Cohesion: 0.07
Nodes (30): CustomerApplianceDocument, SparePartSchema, JOB_SHEET_EDITABLE_STATUSES, resolveTechnicianId(), JobSheetSaveBody, PART_INVENTORY_TRANSACTION_TYPES, PartInventoryTransaction, PartInventoryTransactionDocument (+22 more)

### Community 12 - "ShopSettingsService"
Cohesion: 0.11
Nodes (9): SHOP_SETTINGS_KEY, ShopSettings, ShopSettingsDocument, ShopSettingsSchema, ShopWishlistSchema, ShopController, ShopMaintenanceGuard, ShopService (+1 more)

### Community 13 - "BookingsService"
Cohesion: 0.10
Nodes (9): BookingAuditContext, BookingChangeEventInput, BookingsService, getServiceNow(), statusRequiresTechnician(), isTechOccupyingStatus(), isFixxerStaff(), SlotCheck (+1 more)

### Community 15 - "technician-schedule.ts"
Cohesion: 0.08
Nodes (35): BookingSlotShiftScheduler, TERMINAL_BOOKING_STATUSES, assertNotInPast(), assertValidSlot(), cascade(), describeSlotClash(), formatServiceTime(), freeSlots() (+27 more)

### Community 16 - "UsersService"
Cohesion: 0.13
Nodes (8): bcrypt, @nestjs/jwt, EmailOtpSession, AuthTokens, RefreshToken, UserDocument, isDuplicateKey(), UsersService

### Community 17 - "leads.service.ts"
Cohesion: 0.06
Nodes (16): CreateLeadDto, LeadsController, LeadsModule, LeadsService, Lead, LeadDocument, LeadSchema, LeadStatus (+8 more)

### Community 18 - "feedback.service.spec.ts"
Cohesion: 0.20
Nodes (8): FeedbackModule, FEEDBACK_ELIGIBLE_STATUSES, FeedbackFollowUp, FeedbackFollowUpDocument, FeedbackFollowUpSchema, Feedback, FeedbackDocument, FeedbackSchema

### Community 19 - "technician-engine.ts"
Cohesion: 0.10
Nodes (36): activeJobQuery(), assertAssignableTechnician(), assertAssignmentAccepted(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanAcceptAssignment(), assertCanClaimJob() (+28 more)

### Community 20 - "TechnicianPartRequestsService"
Cohesion: 0.06
Nodes (9): TechnicianPartRequestsController, CreateTechnicianPartRequestDto, TechnicianPartRequestListQueryDto, TechnicianPartRequestOperationDto, TechnicianPartRequestReasonDto, TechnicianPartRequestReturnDto, AdminPartRequestsController, TECHNICIAN_PART_REQUEST_STATUSES (+1 more)

### Community 22 - "class-validator"
Cohesion: 0.11
Nodes (6): class-transformer@^0.5.1, class-transformer, class-validator, FEEDBACK_FOLLOW_UP_STATUSES, UpdateOpsSettingsDto, CreateServiceablePincodeDto

### Community 23 - "@nestjs/swagger"
Cohesion: 0.25
Nodes (9): @nestjs/common, @nestjs/core, @nestjs/passport, @nestjs/swagger, Roles(), ROLES_KEY, RolesGuard, JWT_AUTH (+1 more)

### Community 24 - "admin.controller.ts"
Cohesion: 0.12
Nodes (26): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+18 more)

### Community 25 - "performance-summary.service.ts"
Cohesion: 0.14
Nodes (24): supertest, ACTIVE_BOOKING_STATUSES, DateWindow, PerformanceSummaryGenerationStatus, COMPLETED, FAILED, PREPARING, ServicePerformanceBreakdownSchema (+16 more)

### Community 28 - "dependencies"
Cohesion: 0.06
Nodes (36): dependencies, axios@^1.16.1, @azure/communication-email@^1.1.0, bcrypt@^6.0.0, class-validator@^0.15.1, cloudinary@^2.10.0, csv-parser@^3.2.0, @elastic/elasticsearch@^9.3.4 (+28 more)

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 32 - "ServicesService"
Cohesion: 0.09
Nodes (5): CreateServiceDto, ServiceSubCategoryDto, ServicesController, ServicesModule, ServicesService

### Community 34 - "CreateCheckoutDto"
Cohesion: 0.08
Nodes (5): CheckoutController, CheckoutService, CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto

### Community 35 - "JobCompletionService"
Cohesion: 0.16
Nodes (3): JobCompletionController, JobCompletionService, presentCompletionBooking()

### Community 36 - "Prop"
Cohesion: 0.30
Nodes (10): AdditionalCharge, AddressData, BookingChangeHistoryEntry, GpsLocation, InvoiceData, JobCompletionData, JobDetails, PartsWaitEvent (+2 more)

### Community 37 - "GstBreakdownDto"
Cohesion: 0.08
Nodes (21): GstController, GstBreakdownDto, GstExtractDto, GstLineDto, applyExclusiveTax(), breakdownInvoice(), breakdownLine(), extractInclusiveTax() (+13 more)

### Community 38 - "TechnicianAuthService"
Cohesion: 0.09
Nodes (5): TechnicianAuthController, TechnicianAuthService, OtpService, TokenService, RefreshTokenDocument

### Community 39 - "TechniciansService"
Cohesion: 0.09
Nodes (6): TechnicianEngineService, buildJobsService(), buildProfile(), TechnicianProfileService, build(), TechniciansService

### Community 40 - "build-shop-api-docx.py"
Cohesion: 0.16
Nodes (18): add_bottom_border(), add_code_block(), add_footer(), add_html_table(), add_method_heading(), add_rich_paragraph(), walk(), configure_styles() (+10 more)

### Community 41 - "scripts"
Cohesion: 0.07
Nodes (28): scripts, ac:merge, ac:pipeline, ac:scrape, ac:seed, ac:upload, ac:verify, build (+20 more)

### Community 42 - "part-orders.service.ts"
Cohesion: 0.05
Nodes (39): Appliance, ApplianceDocument, ApplianceSchema, DESCRIPTION_SECTION_TYPES, DescriptionFeature, DescriptionSection, DescriptionSectionType, DimensionSpec (+31 more)

### Community 43 - "@nestjs/mongoose"
Cohesion: 0.05
Nodes (38): @nestjs/mongoose, AdminModule, AuthModule, EmailOtpSessionSchema, BookingsModule, CustomerAppliancesModule, CustomerAppliance, CustomerApplianceSchema (+30 more)

### Community 44 - "elasticsearch"
Cohesion: 0.09
Nodes (25): container_name, driver, environment, healthcheck, image, ports, volumes, interval (+17 more)

### Community 45 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, esModuleInterop (+16 more)

### Community 47 - "steps"
Cohesion: 0.09
Nodes (22): env, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, NEXT_PUBLIC_API_URL (+14 more)

### Community 48 - "upload-to-cloudinary.ts"
Cohesion: 0.17
Nodes (16): SEED_JSON, buildSkuIndex(), loadSeedProducts(), AcStockType, AcStockUploadItem, CloudinaryManifest, DescriptionSection, ParsedStockItem (+8 more)

### Community 49 - "seed-appliances.ts"
Cohesion: 0.15
Nodes (22): applyPricing(), buildDescriptionSections(), buildTechnicalDescription(), coolingBtu(), DATA_JSON, DescriptionSection, DescriptionSectionType, loadProducts() (+14 more)

### Community 50 - "fixxer-release.sh"
Cohesion: 0.22
Nodes (21): build_release(), current_release(), data_services(), deploy_app(), die(), HEALTH, health_check(), list_app() (+13 more)

### Community 51 - "verify-images.ts"
Cohesion: 0.12
Nodes (21): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), validateImageFile(), buildVerifyReport() (+13 more)

### Community 54 - "SparePartsController"
Cohesion: 0.11
Nodes (3): CreateSparePartDto, SparePartsQueryDto, SparePartsController

### Community 55 - "technician-onboarding.controller.ts"
Cohesion: 0.15
Nodes (8): paymentWebhookSecret(), webhookSecretMatches(), JobCompletionBodyDto, MapSerialDto, OnboardingCallDto, OnboardingEventDto, ReturnInventoryPartDto, UploadVerificationDocumentDto

### Community 57 - "PerformanceSummaryController"
Cohesion: 0.08
Nodes (8): PerformanceSummaryController, PerformanceSummaryQueryDto, businessDateFromInstant(), isDuplicateKeyError(), parseBusinessDate(), PerformanceSummaryService, previousBusinessDate(), windowForBusinessDate()

### Community 58 - "steps"
Cohesion: 0.10
Nodes (19): runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs, build (+11 more)

### Community 59 - "scripts/seed-appliances.js"
Cohesion: 0.20
Nodes (15): buildDescription(), envPath, fs, buildHighlights(), buildProduct(), calcPrice(), main(), parseTon() (+7 more)

### Community 60 - "seed-5000-parts.js"
Cohesion: 0.14
Nodes (19): APPLIANCE_TYPES, BRANDS, COMMON_PART_CATEGORIES, generateDescription(), generateName(), generatePartNumber(), generatePrice(), generateSKU() (+11 more)

### Community 61 - "customer-booking.helpers.ts"
Cohesion: 0.18
Nodes (12): AWAITING_ASSIGNMENT, buildCustomerPricingSummary(), CUSTOMER_STATUS_STEPS, CustomerPricingSummary, CustomerStatusTone, CustomerStatusView, getCustomerStatusView(), pickUpcomingVisitSchedule() (+4 more)

### Community 62 - "CreatePartOrderDto"
Cohesion: 0.13
Nodes (6): plainText(), sanitizeContact(), ApplianceOrderItemDto, ContactDataDto, CreatePartOrderDto, OrderItemDto

### Community 63 - "RecordSettlementPaymentDto"
Cohesion: 0.15
Nodes (10): SettlementReconciliationStatus, DISPUTED, MATCHED, PENDING, AddSettlementAdjustmentDto, MarkSettlementPayableDto, PrepareSettlementsDto, ReconcileSettlementDto (+2 more)

### Community 67 - "upload-to-cloudinary.ts"
Cohesion: 0.36
Nodes (9): isImageFile(), listImageFiles(), slugForSku(), CloudinarySkuManifest, cloudinaryFolderBase(), main(), requireEnv(), uploadFile() (+1 more)

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.25
Nodes (16): downloadImage(), extFromUrl(), IMAGE_EXT, normalizeImageUrl(), sleep(), skuImageDir(), collectRawImageUrls(), findProductUrl() (+8 more)

### Community 69 - "WishlistController"
Cohesion: 0.10
Nodes (3): SyncWishlistDto, WishlistController, WishlistService

### Community 70 - "cart.service.ts"
Cohesion: 0.17
Nodes (17): ShopWishlist, ShopWishlistDocument, ShopWishlistItem, ShopWishlistItemSchema, applianceToShopCard(), applyDiscount(), discountPercent(), formatBrand() (+9 more)

### Community 73 - "dotenv"
Cohesion: 0.12
Nodes (9): serviceablePincodes, dotenv, NON_OCCUPYING, images, SeedItem, seedItems, seedShopAppliances(), ShopCategory (+1 more)

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 79 - "bill-email.service.ts"
Cohesion: 0.05
Nodes (36): RFC-2047, AzureEmailService, buildMimeMessage(), EmailAttachment, EmailMessage, EmailService, encodeAddress(), encodeHeader() (+28 more)

### Community 80 - "paths.ts"
Cohesion: 0.16
Nodes (22): getArg(), getArgNumber(), parseArgs(), ENV_PATH, IMAGES_ROOT, MANIFEST_JSON, PIPELINE_ROOT, STOCK_UPLOAD_JSON (+14 more)

### Community 81 - "job-completion.service.ts"
Cohesion: 0.06
Nodes (31): adapt(), rootParentId(), usagesForBooking(), idStr(), isOidHex(), isPaidBooking(), isWarrantyClaim(), originalCoveredAt() (+23 more)

### Community 82 - "@nestjs/schedule"
Cohesion: 0.19
Nodes (4): @nestjs/schedule@^6.1.3, @nestjs/schedule, PerformanceSummaryScheduler, SettlementScheduler

### Community 84 - "technician-jobs.service.ts"
Cohesion: 0.08
Nodes (14): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditField, buildChangeEvent(), normalizeAuditValue(), omitTechnicianForbiddenBookingFields(), TECHNICIAN_OMIT_BOOKING_FIELDS, SlotEligibility (+6 more)

### Community 85 - "seed.js"
Cohesion: 0.17
Nodes (14): exceljs@^4.4.0, exceljs, cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs (+6 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.25
Nodes (3): client, { MongoClient }, { MongoClient }

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

### Community 92 - "Prop"
Cohesion: 0.60
Nodes (3): ServicePerformanceBreakdown, ServicePerformanceMetricBreakdown, TechnicianPerformanceBreakdown

### Community 93 - "AddCartItemDto"
Cohesion: 0.27
Nodes (3): AddCartItemDto, ApplyCouponDto, UpdateCartItemDto

### Community 96 - "SettlementStatus"
Cohesion: 0.20
Nodes (10): SettlementStatus, APPROVED, CANCELLED, PAID, PAYABLE, PREPARATION_FAILED, PREPARED, PREPARING (+2 more)

### Community 97 - "job-sheet-defaults.ts"
Cohesion: 0.27
Nodes (9): addMonths(), blank(), buildJobSheetDefaults(), formatDate(), isGeneratedWarrantyDesc(), JobSheetPart, partLabel(), partsFromVisits() (+1 more)

### Community 99 - "SparePartsService"
Cohesion: 0.11
Nodes (5): @nestjs/elasticsearch@^11.1.0, @nestjs/elasticsearch, SearchModule, PARTS_INDEX, SearchService

### Community 100 - "UpdateOrderBillDto"
Cohesion: 0.24
Nodes (3): BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto

### Community 101 - "OffersService"
Cohesion: 0.06
Nodes (13): AdminOffersController, OffersController, OffersModule, OfferInput, OffersService, Offer, OFFER_AUDIENCES, OFFER_THEMES (+5 more)

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 103 - "booking.schema.ts"
Cohesion: 0.12
Nodes (14): AdditionalChargeSchema, AddressDataSchema, BOOKING_CHANGE_ACTOR_ROLES, BookingChangeHistoryEntrySchema, GpsLocationSchema, InvoiceDataSchema, JobCompletionDataSchema, JobDetailsSchema (+6 more)

### Community 104 - "technician-jobs.controller.ts"
Cohesion: 0.28
Nodes (5): PaymentMethodDto, CurrentUser, RequireActiveTechnician(), REQUIRE_ACTIVE_KEY, TechnicianGuard

### Community 105 - "auth.controller.ts"
Cohesion: 0.28
Nodes (8): AuthTokenResponseDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto, SendEmailOtpDto, VerifyEmailOtpDto, QuickLoginRateLimitGuard

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 108 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^17.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 109 - "check_atlas_full.js"
Cohesion: 0.50
Nodes (4): client, main(), { MongoClient }, windowForBusinessDate()

### Community 110 - "check_atlas_queries.js"
Cohesion: 0.50
Nodes (4): client, main(), { MongoClient }, windowForBusinessDate()

### Community 111 - "settlements.service.ts"
Cohesion: 0.15
Nodes (15): SettlementItemClaimStatus, CLAIMED, FINALIZED, RELEASED, SettlementPaymentStatus, FAILED, NOT_INITIATED, PENDING (+7 more)

### Community 112 - "CreateBookingDto"
Cohesion: 0.47
Nodes (3): BookingAddressDto, BookingProductDetailsDto, CreateBookingDto

### Community 115 - "nest-cli.json"
Cohesion: 0.29
Nodes (6): collection, compilerOptions, deleteOutDir, plugins, $schema, sourceRoot

### Community 116 - "image-urls.ts"
Cohesion: 0.60
Nodes (5): filterAndRankImageUrls(), imageContentKey(), isProductImageUrl(), isRejectedImageUrl(), upscaleMarketplaceImageUrl()

### Community 117 - "seed-services.js"
Cohesion: 0.29
Nodes (5): mongoose, Service, SERVICES_DATA, ServiceSchema, SubCategorySchema

### Community 118 - "seed-appliances.js"
Cohesion: 0.33
Nodes (4): Appliance, applianceSchema, godrejACs, mongoose

### Community 122 - "seed-admin.js"
Cohesion: 0.40
Nodes (3): bcrypt, mongoose, UserSchema

### Community 124 - "SparePartsService"
Cohesion: 0.08
Nodes (9): ServiceablePincode, ServiceablePincodeDocument, ServiceablePincodeSchema, ServiceablePincodesService, InstallationOption, DELIVERY_CHARGE_RUPEES, SparePart, SparePartDocument (+1 more)

### Community 127 - "overrides"
Cohesion: 0.50
Nodes (4): overrides, mongodb, multer, proxy-addr

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.36
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 144 - "main.ts"
Cohesion: 0.16
Nodes (8): passport-jwt@^4.0.1, passport-jwt, AppModule, JwtStrategy, assertFixxerCodeConfigured(), jwtSecret(), setupSwagger(), bootstrap()

### Community 157 - "fixxer-code.ts"
Cohesion: 0.29
Nodes (9): sealCode(), decryptFixxerCode(), encryptionKey(), FixxerCodeFields, fixxerCodeKey(), fixxerCodesMatch(), issueFixxerCode(), SECRET_FIELDS (+1 more)

### Community 160 - "wishlist.dto.ts"
Cohesion: 0.27
Nodes (4): AddWishlistItemDto, SoftWishlistSnapshotDto, WishlistItemIdParams, WishlistItemRefDto

### Community 161 - "cart.schema.ts"
Cohesion: 0.33
Nodes (6): ShopCart, ShopCartCoupon, ShopCartCouponSchema, ShopCartItem, ShopCartItemSchema, ShopCartSchema

## Knowledge Gaps
- **34 isolated node(s):** `FIXXER_LOCKED`, `REPO`, `PM2N`, `HEALTH`, `RFC-2047` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1022 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **55 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `mongoose` connect `spare-parts.service.ts` to `appliance.dto.ts`, `bookings.service.ts`, `technician-onboarding.service.ts`, `ops.module.ts`, `package.json`, `Booking`, `ShopSettingsService`, `technician-schedule.ts`, `UsersService`, `leads.service.ts`, `feedback.service.spec.ts`, `technician-engine.ts`, `performance-summary.service.ts`, `dependencies`, `ServicesService`, `cart.schema.ts`, `TechniciansService`, `part-orders.service.ts`, `@nestjs/mongoose`, `seed-appliances.ts`, `seed-5000-parts.js`, `cart.service.ts`, `dotenv`, `seed-spare-parts-v2.js`, `seed-spare-parts.js`, `bill-email.service.ts`, `job-completion.service.ts`, `technician-jobs.service.ts`, `seed.js`, `OffersService`, `booking.schema.ts`, `fix-spare-part-unit-prices.js`, `settlements.service.ts`, `seed-services.js`, `seed-appliances.js`, `seed-admin.js`, `SparePartsService`?**
  _High betweenness centrality (0.162) - this node is a cross-community bridge._
- **What connects `FIXXER_LOCKED`, `REPO`, `PM2N` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `AdminController` be split into smaller, more focused modules?**
  _Cohesion score 0.12477718360071301 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/common` connect `@nestjs/swagger` to `appliance.dto.ts`, `bookings.service.ts`, `technician-onboarding.service.ts`, `ops.module.ts`, `spare-parts.service.ts`, `package.json`, `Booking`, `ShopSettingsService`, `technician-schedule.ts`, `UsersService`, `main.ts`, `feedback.service.spec.ts`, `leads.service.ts`, `technician-engine.ts`, `admin.controller.ts`, `performance-summary.service.ts`, `dependencies`, `ServicesService`, `GstBreakdownDto`, `TechniciansService`, `part-orders.service.ts`, `@nestjs/mongoose`, `technician-onboarding.controller.ts`, `cart.service.ts`, `bill-email.service.ts`, `job-completion.service.ts`, `@nestjs/schedule`, `app.controller.ts`, `technician-jobs.service.ts`, `SparePartsService`, `OffersService`, `booking.schema.ts`, `technician-jobs.controller.ts`, `auth.controller.ts`, `settlements.service.ts`, `assertValidCalendarDate`, `SparePartsService`?**
  _High betweenness centrality (0.153) - this node is a cross-community bridge._
- **Should `appliance.dto.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06997929606625258 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `@nestjs/mongoose` to `appliance.dto.ts`, `bookings.service.ts`, `technician-onboarding.service.ts`, `ops.module.ts`, `spare-parts.service.ts`, `package.json`, `Booking`, `ShopSettingsService`, `technician-schedule.ts`, `UsersService`, `leads.service.ts`, `feedback.service.spec.ts`, `technician-engine.ts`, `performance-summary.service.ts`, `dependencies`, `ServicesService`, `cart.schema.ts`, `part-orders.service.ts`, `cart.service.ts`, `bill-email.service.ts`, `job-completion.service.ts`, `technician-jobs.service.ts`, `OffersService`, `booking.schema.ts`, `settlements.service.ts`, `SparePartsService`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `bookings.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09221525600835946 - nodes in this community are weakly interconnected._